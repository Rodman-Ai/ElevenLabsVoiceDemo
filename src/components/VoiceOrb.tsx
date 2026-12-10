import { useEffect, useRef } from "react";

interface Props {
  status: string;
  isSpeaking: boolean;
  getInputVolume: () => number;
  getOutputVolume: () => number;
  avatarUrl?: string;
  onClick: () => void;
}

/** A circle that breathes with whoever is talking. Drives CSS vars per frame. */
export function VoiceOrb({ status, isSpeaking, getInputVolume, getOutputVolume, avatarUrl, onClick }: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    let smooth = 0;
    const tick = () => {
      let level = 0;
      if (status === "connected") {
        try {
          level = isSpeaking ? getOutputVolume() : getInputVolume();
        } catch {
          level = 0;
        }
      }
      smooth += (level - smooth) * 0.25;
      ref.current?.style.setProperty("--level", smooth.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [status, isSpeaking, getInputVolume, getOutputVolume]);

  return (
    <button
      ref={ref}
      className={`orb orb--${status} ${isSpeaking ? "orb--speaking" : ""}`}
      onClick={onClick}
      aria-label={status === "connected" ? "End conversation" : "Start conversation"}
    >
      {avatarUrl ? <img src={avatarUrl} alt="" /> : <span className="orb-placeholder">AI</span>}
    </button>
  );
}
