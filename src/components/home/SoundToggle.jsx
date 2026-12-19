import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function SoundToggle() {
  const [muted, setMuted] = useState(true);
  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);

  const ensureAudio = () => {
    if (audioCtxRef.current) return audioCtxRef.current;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    const freqs = [110, 164.81, 220];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = f;
      filter.type = "lowpass";
      filter.frequency.value = 340;
      g.gain.value = idx === 0 ? 0.035 : 0.015;
      osc.connect(filter);
      filter.connect(g);
      g.connect(master);
      osc.start();
    });

    audioCtxRef.current = ctx;
    gainRef.current = master;
    return ctx;
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleSound = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    const ctx = ensureAudio();
    if (!ctx || !gainRef.current) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    gainRef.current.gain.cancelScheduledValues(now);
    gainRef.current.gain.linearRampToValueAtTime(nextMuted ? 0.0 : 0.55, now + 0.45);
  };

  return (
    <button
      type="button"
      className="fd-sound-btn"
      onClick={toggleSound}
      aria-label={muted ? "Play ambient sound" : "Mute ambient sound"}
      aria-pressed={muted}
    >
      {muted ? (
        <VolumeX size={19} strokeWidth={1.7} aria-hidden="true" />
      ) : (
        <Volume2 size={19} strokeWidth={1.7} aria-hidden="true" />
      )}
    </button>
  );
}
