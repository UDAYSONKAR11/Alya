"use client";

import { useEffect, useRef, useState } from "react";

export function AmbientSound() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!enabled) {
      oscillatorRef.current = null;
      gainRef.current = null;
      return;
    }

    const audioWindow = window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };
    const AudioContextClass = audioWindow.AudioContext || audioWindow.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = contextRef.current ?? new AudioContextClass();
    contextRef.current = context;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 72;
    gain.gain.value = 0.018;
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillatorRef.current = oscillator;
    gainRef.current = gain;

    return () => {
      oscillator.stop();
      if (oscillatorRef.current === oscillator) oscillatorRef.current = null;
      if (gainRef.current === gain) gainRef.current = null;
    };
  }, [enabled]);

  return (
    <button onClick={() => setEnabled((value) => !value)} className="fixed bottom-5 left-5 z-50 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70 backdrop-blur-xl transition hover:text-white" aria-pressed={enabled}>
      {enabled ? "Sound On" : "Sound Off"}
    </button>
  );
}
