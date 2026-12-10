import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useConversation } from "@elevenlabs/react";
import { SLOTS } from "./creative/manifest";
import { useCreativeAssets } from "./creative/useCreativeAssets";
import { SoundBank } from "./audio/soundBank";
import { VoiceOrb } from "./components/VoiceOrb";
import { Transcript, type Line } from "./components/Transcript";
import { AssetPanel } from "./components/AssetPanel";

const AGENT_ID = import.meta.env.VITE_ELEVENLABS_AGENT_ID as string | undefined;

export default function App() {
  const assets = useCreativeAssets();
  const sounds = useMemo(() => (assets ? new SoundBank(assets) : null), [assets]);
  const [entered, setEntered] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [error, setError] = useState<string | null>(null);
  const lastMode = useRef<string>("listening");

  const conversation = useConversation({
    onConnect: () => {
      sounds?.play("connect");
      sounds?.startMusic();
    },
    onDisconnect: () => {
      sounds?.play("disconnect");
      sounds?.stopMusic();
    },
    onError: (message: string) => {
      sounds?.play("error");
      setError(message);
    },
    onMessage: ({ message, role }) => {
      setLines((prev) => [...prev, { role, text: message, at: Date.now() }]);
    },
    onModeChange: ({ mode }) => {
      sounds?.duck(mode === "speaking");
      if (mode === "listening" && lastMode.current === "speaking") sounds?.play("listening", 0.4);
      lastMode.current = mode;
    },
  });

  const live = conversation.status === "connected" || conversation.status === "connecting";

  const toggle = useCallback(async () => {
    setError(null);
    if (live) return conversation.endSession();
    if (!AGENT_ID) return setError("Set VITE_ELEVENLABS_AGENT_ID in .env.local (see docs/AGENT_SETUP.md).");
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      conversation.startSession({ agentId: AGENT_ID, connectionType: "webrtc" });
    } catch {
      sounds?.play("error");
      setError("Microphone permission is needed to talk.");
    }
  }, [live, conversation, sounds]);

  // Space bar toggles the conversation once you are past the splash.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (entered && e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        void toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entered, toggle]);

  const enter = () => {
    setEntered(true);
    sounds?.play("welcome", 1);
  };

  const bg = assets?.background ? `url(${SLOTS.background.path})` : undefined;

  return (
    <main className="app" style={{ backgroundImage: bg }}>
      {!entered ? (
        <button className="splash" onClick={enter} disabled={!assets}>
          <span className="splash-title">Nova</span>
          <span className="splash-sub">{assets ? "Tap to begin" : "Loading..."}</span>
        </button>
      ) : (
        <>
          <VoiceOrb
            status={conversation.status}
            isSpeaking={conversation.isSpeaking}
            getInputVolume={conversation.getInputVolume}
            getOutputVolume={conversation.getOutputVolume}
            avatarUrl={assets?.avatar ? SLOTS.avatar.path : undefined}
            onClick={toggle}
          />
          <p className="hint">
            {conversation.status === "connecting"
              ? "Connecting..."
              : live
                ? conversation.isSpeaking
                  ? "Nova is speaking"
                  : "Listening. Tap to end."
                : "Tap the orb or press Space to talk"}
          </p>
          {error && <p className="error">{error}</p>}
          <Transcript lines={lines} />
        </>
      )}
      {assets && <AssetPanel status={assets} />}
    </main>
  );
}
