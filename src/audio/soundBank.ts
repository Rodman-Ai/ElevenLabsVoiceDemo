import { SLOTS, type SlotId } from "../creative/manifest";
import type { AssetStatus } from "../creative/useCreativeAssets";

/**
 * Plays the app's UI sounds and background music.
 *
 * Real files come from the ElevenCreative MCP. Until a file exists, each slot
 * falls back to an obviously synthetic WebAudio beep: the point is that the
 * placeholder sounds like a placeholder, so nobody ships it by accident.
 */

type SfxId = Extract<SlotId, "connect" | "listening" | "disconnect" | "error" | "welcome">;

const PLACEHOLDER_TONES: Record<SfxId, number[]> = {
  connect: [440, 660],
  listening: [880],
  disconnect: [660, 440],
  error: [180],
  welcome: [523, 659, 784],
};

const MUSIC_VOLUME = 0.35;
const MUSIC_DUCKED = 0.08;

export class SoundBank {
  private ctx: AudioContext | null = null;
  private music: HTMLAudioElement | null = null;
  private placeholderMusic: { gain: GainNode; stop: () => void } | null = null;
  private fadeTimer: number | undefined;

  constructor(private status: AssetStatus) {}

  private audioCtx() {
    this.ctx ??= new AudioContext();
    return this.ctx;
  }

  play(id: SfxId, volume = 0.8) {
    if (this.status[id]) {
      const a = new Audio(SLOTS[id].path);
      a.volume = volume;
      void a.play().catch(() => {});
    } else {
      this.beep(PLACEHOLDER_TONES[id], volume * 0.25);
    }
  }

  private beep(freqs: number[], volume: number) {
    const ctx = this.audioCtx();
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = f;
      const t = ctx.currentTime + i * 0.12;
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.11);
    });
  }

  startMusic() {
    if (this.status.ambient) {
      if (!this.music) {
        this.music = new Audio(SLOTS.ambient.path);
        this.music.loop = true;
        this.music.volume = 0;
      }
      void this.music.play().catch(() => {});
      this.fadeTo(MUSIC_VOLUME);
    } else if (!this.placeholderMusic) {
      // Flat sine drone: deliberately bland.
      const ctx = this.audioCtx();
      const gain = ctx.createGain();
      gain.gain.value = 0.03;
      const osc = ctx.createOscillator();
      osc.frequency.value = 110;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      this.placeholderMusic = { gain, stop: () => osc.stop() };
    }
  }

  stopMusic() {
    this.fadeTo(0, () => this.music?.pause());
    this.placeholderMusic?.stop();
    this.placeholderMusic = null;
  }

  /** Lower the music while the AI is talking, raise it while it listens. */
  duck(ducked: boolean) {
    const target = ducked ? MUSIC_DUCKED : MUSIC_VOLUME;
    if (this.music && !this.music.paused) this.fadeTo(target);
    if (this.placeholderMusic) this.placeholderMusic.gain.gain.value = ducked ? 0.01 : 0.03;
  }

  private fadeTo(target: number, done?: () => void) {
    const el = this.music;
    if (!el) return done?.();
    window.clearInterval(this.fadeTimer);
    this.fadeTimer = window.setInterval(() => {
      const next = el.volume + Math.sign(target - el.volume) * 0.02;
      if (Math.abs(target - el.volume) <= 0.02) {
        el.volume = target;
        window.clearInterval(this.fadeTimer);
        done?.();
      } else {
        el.volume = Math.min(1, Math.max(0, next));
      }
    }, 30);
  }
}
