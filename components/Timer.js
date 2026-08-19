"use client";

import { useEffect, useRef, useState } from "react";

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    [0, 0.18, 0.36].forEach((delay, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 660 + i * 110;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + 0.4);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.42);
    });
  } catch (e) {
    // audio not available, fail silently
  }
}

export default function Timer({
  durationMinutes,
  label,
  onComplete,
  compact = false,
}) {
  const totalSeconds = Math.round(durationMinutes * 60);
  const [remaining, setRemaining] = useState(totalSeconds);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setRemaining(totalSeconds);
    setFinished(false);
    setRunning(false);
  }, [totalSeconds]);

  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            setFinished(true);
            playChime();
            onComplete && onComplete();
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const progress = 1 - remaining / totalSeconds;
  const circumference = 2 * Math.PI * 54;

  const reset = () => {
    clearInterval(intervalRef.current);
    setRemaining(totalSeconds);
    setRunning(false);
    setFinished(false);
  };

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <span
          className={`font-mono text-lg tabular-nums ${
            finished ? "text-sage-600 dark:text-sage-300" : ""
          }`}
        >
          {formatTime(remaining)}
        </span>
        <button
          onClick={() => setRunning((r) => !r)}
          disabled={remaining === 0}
          className="btn-secondary !px-3 !py-1 text-xs"
        >
          {running ? "Jeda" : remaining === totalSeconds ? "Mulai" : "Lanjut"}
        </button>
        <button onClick={reset} className="btn-secondary !px-3 !py-1 text-xs">
          Ulang
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      {label && (
        <p className="text-sm font-medium text-ink-soft dark:text-ink-darksoft uppercase tracking-wide">
          {label}
        </p>
      )}
      <div className="relative w-36 h-36 sm:w-44 sm:h-44">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            strokeWidth="6"
            className="stroke-paper-border dark:stroke-paper-darkborder"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            className={
              finished
                ? "stroke-sage-500"
                : "stroke-clay-500 transition-[stroke-dashoffset] duration-1000 ease-linear"
            }
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-2xl sm:text-3xl font-medium tabular-nums">
            {formatTime(remaining)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setRunning((r) => !r)}
          disabled={remaining === 0}
          className="btn-primary"
        >
          {running ? "Jeda" : remaining === totalSeconds ? "Mulai" : "Lanjutkan"}
        </button>
        <button onClick={reset} className="btn-secondary">
          Ulang
        </button>
      </div>

      {finished && (
        <p className="text-sm text-sage-600 dark:text-sage-300 font-medium animate-fadeUp">
          Waktu habis — lanjut ke langkah berikutnya.
        </p>
      )}
    </div>
  );
}
