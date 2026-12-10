/**
 * Creative asset manifest.
 *
 * Every sound, voice line and image the app uses is a "slot". Each slot has:
 *  - a file path under /public/creative (where you drop the generated file)
 *  - the prompt you give the ElevenCreative MCP to generate it
 *  - a placeholder the app falls back to until the real file exists
 *
 * Keep this file and docs/ELEVENCREATIVE_PROMPTS.md in sync. Run
 * `npm run check:assets` to see which slots are still placeholders.
 */

export type SlotKind = "voice" | "sfx" | "music" | "image";

export interface CreativeSlot {
  id: string;
  kind: SlotKind;
  /** Public URL the app loads. File lives at public/<path>. */
  path: string;
  /** What the slot does in the product. */
  role: string;
  /** Prompt to paste into the ElevenCreative MCP session. */
  prompt: string;
  /** Paste the Flow link here after generating, so the asset stays editable. */
  flowUrl?: string;
}

export const SLOTS = {
  welcome: {
    id: "welcome",
    kind: "voice",
    path: "/creative/voice/welcome.mp3",
    role: "Spoken intro on the splash screen, before the live conversation starts.",
    prompt:
      "Generate a short voiceover, warm and slightly playful, under 6 seconds: " +
      "\"Hey. I'm Nova. Tap the orb whenever you want to talk.\"",
  },
  connect: {
    id: "connect",
    kind: "sfx",
    path: "/creative/sfx/connect.mp3",
    role: "Plays when the voice session connects.",
    prompt:
      "Generate a sound effect: a soft, rising two-note glass chime, " +
      "futuristic but friendly, 0.8 seconds, clean tail, no reverb wash.",
  },
  listening: {
    id: "listening",
    kind: "sfx",
    path: "/creative/sfx/listening.mp3",
    role: "Subtle cue when the AI hands the turn back to you.",
    prompt:
      "Generate a sound effect: a very subtle UI tick with a hint of air, " +
      "0.3 seconds, quiet enough to sit under speech.",
  },
  disconnect: {
    id: "disconnect",
    kind: "sfx",
    path: "/creative/sfx/disconnect.mp3",
    role: "Plays when the session ends.",
    prompt:
      "Generate a sound effect: a gentle descending two-note chime that " +
      "mirrors a rising connect chime, 0.8 seconds.",
  },
  error: {
    id: "error",
    kind: "sfx",
    path: "/creative/sfx/error.mp3",
    role: "Plays on connection or mic errors.",
    prompt:
      "Generate a sound effect: a soft, low muted blip that signals a problem " +
      "without sounding alarming, 0.4 seconds.",
  },
  ambient: {
    id: "ambient",
    kind: "music",
    path: "/creative/music/ambient-loop.mp3",
    role: "Background bed. Ducks automatically while the AI is speaking.",
    prompt:
      "Generate music: a 60 second seamless ambient loop, warm analog pads, " +
      "slow evolving texture, no drums, no melody that competes with a voice, " +
      "calm and modern.",
  },
  avatar: {
    id: "avatar",
    kind: "image",
    path: "/creative/images/avatar.png",
    role: "The AI's face, shown inside the voice orb.",
    prompt:
      "Generate an image: a friendly abstract AI character made of soft " +
      "glowing light, centered, circular composition, dark background, 1:1.",
  },
  background: {
    id: "background",
    kind: "image",
    path: "/creative/images/background.jpg",
    role: "Full-screen backdrop behind the conversation.",
    prompt:
      "Generate an image: a dark, moody gradient landscape with subtle " +
      "aurora light, lots of negative space in the center, 16:9.",
  },
} as const satisfies Record<string, CreativeSlot>;

export type SlotId = keyof typeof SLOTS;
export const ALL_SLOTS: CreativeSlot[] = Object.values(SLOTS);
