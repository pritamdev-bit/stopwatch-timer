import { useState, useEffect, useRef, useCallback } from "react";

const CIRC = 2 * Math.PI * 96;

function fmtSec(s) {
  const total = Math.max(0, s);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = Math.floor(total % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

const PRESETS = [
  { label: "1m", secs: 60 },
  { label: "5m", secs: 300 },
  { label: "10m", secs: 600 },
  { label: "25m", secs: 1500 },
  { label: "1h", secs: 3600 },
];

export default function TimerApp() {
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(300);
  const [target, setTarget] = useState(300);
  const [done, setDone] = useState(false);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);

  const startTimeRef = useRef(null);
  const targetRef = useRef(300);
  const rafRef = useRef(null);

  const ringOffset = done
    ? CIRC
    : CIRC * (1 - Math.min(1, Math.max(0, remaining / target)));
  const isDanger = !done && remaining / target < 0.2;

  const tick = useCallback(() => {
    const now = performance.now();
    const rem = targetRef.current - (now - startTimeRef.current) / 1000;
    if (rem <= 0) {
      setRemaining(0);
      setRunning(false);
      setDone(true);
      return;
    }
    setRemaining(rem);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const start = useCallback(() => {
    const secs = hours * 3600 + minutes * 60 + seconds || 300;
    targetRef.current = secs;
    setTarget(secs);
    setRemaining(secs);
    setDone(false);
    startTimeRef.current = performance.now();
    setRunning(true);
    rafRef.current = requestAnimationFrame(tick);
  }, [hours, minutes, seconds, tick]);

  const pause = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    targetRef.current = remaining;
    setTarget(remaining);
    setRunning(false);
  }, [remaining]);

  const resume = useCallback(() => {
    startTimeRef.current = performance.now();
    setRunning(true);
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const reset = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setDone(false);
    const secs = hours * 3600 + minutes * 60 + seconds || 300;
    setTarget(secs);
    setRemaining(secs);
  }, [hours, minutes, seconds]);

  const applyPreset = useCallback((secs) => {
    if (running) return;
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    setHours(h);
    setMinutes(m);
    setSeconds(s);
    setTarget(secs);
    setRemaining(secs);
    setDone(false);
  }, [running]);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleInputChange = (setter) => (e) => {
    if (running) return;
    const val = Math.max(0, parseInt(e.target.value) || 0);
    setter(val);
    // Update display on next render via useEffect
  };

  useEffect(() => {
    if (!running && !done) {
      const secs = hours * 3600 + minutes * 60 + seconds || 0;
      setTarget(secs);
      setRemaining(secs);
    }
  }, [hours, minutes, seconds, running, done]);

  return (
    <div className="bg-white border-y flex items-center justify-center font-mono h-[80%]">
      <div className="flex flex-col items-center gap-8 p-8 w-full max-w-sm">

        {/* Ring + Display */}
        <div className="relative w-56 h-56">
          <svg
            className="-rotate-90 absolute inset-0"
            viewBox="0 0 220 220"
            width="220"
            height="220"
          >
            {/* Track */}
            <circle
              cx="110" cy="110" r="96"
              fill="none"
              stroke="#262626"
              strokeWidth="6"
            />
            {/* Progress */}
            <circle
              cx="110" cy="110" r="96"
              fill="none"
              stroke={done ? "#404040" : isDanger ? "#ef4444" : "#f5f5f5"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={ringOffset}
              style={{ transition: "stroke-dashoffset 0.25s linear, stroke 0.4s" }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            <span
              className={`text-4xl font-medium tracking-tight transition-colors duration-300 ${
                done ? "text-neutral-600" : isDanger ? "text-red-400" : "text-neutral-600"
              }`}
            >
              {fmtSec(remaining)}
            </span>
            <span className="text-xs tracking-widest uppercase text-neutral-600">
              {done ? "done" : running ? "remaining" : "ready"}
            </span>
          </div>
        </div>

        {/* Preset buttons */}
        {!running && !done && (
          <div className="flex gap-2 flex-wrap justify-center">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => applyPreset(p.secs)}
                className="px-3 py-1 rounded-full border border-neutral-800 text-neutral-400 text-xs hover:border-neutral-600 hover:text-neutral-200 transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        {/* Custom time inputs */}
        {!running && !done && (
          <div className="flex items-center gap-2 text-neutral-400 text-sm">
            <input
              type="number"
              min="0" max="23"
              value={hours}
              onChange={handleInputChange(setHours)}
              className="w-12 text-center bg-neutral-900 border border-neutral-800 rounded-lg py-1 text-neutral-100 text-base focus:outline-none focus:border-neutral-600"
            />
            <span>h</span>
            <input
              type="number"
              min="0" max="59"
              value={minutes}
              onChange={handleInputChange(setMinutes)}
              className="w-12 text-center bg-neutral-900 border border-neutral-800 rounded-lg py-1 text-neutral-100 text-base focus:outline-none focus:border-neutral-600"
            />
            <span>m</span>
            <input
              type="number"
              min="0" max="59"
              value={seconds}
              onChange={handleInputChange(setSeconds)}
              className="w-12 text-center bg-neutral-900 border border-neutral-800 rounded-lg py-1 text-neutral-100 text-base focus:outline-none focus:border-neutral-600"
            />
            <span>s</span>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center gap-4">
          {/* Reset — shown when paused or done */}
          {(!running || done) && (remaining !== target || done) && (
            <button
              onClick={reset}
              className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-500 hover:text-neutral-300 hover:border-neutral-600 transition-colors"
              aria-label="Reset"
            >
              {/* Refresh icon */}
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4.06 9a9 9 0 1 1 .34 6"/>
              </svg>
            </button>
          )}

          {/* Main play/pause button */}
          {!done && (
            <button
              onClick={running ? pause : (remaining < target && remaining > 0 ? resume : start)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                running
                  ? "bg-neutral-800 border border-neutral-700 text-neutral-300"
                  : "bg-neutral-100 text-neutral-900 hover:bg-white"
              }`}
              aria-label={running ? "Pause" : "Start"}
            >
              {running ? (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1"/>
                  <rect x="14" y="4" width="4" height="16" rx="1"/>
                </svg>
              ) : (
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5.14v14l11-7-11-7z"/>
                </svg>
              )}
            </button>
          )}

          {done && (
            <button
              onClick={reset}
              className="px-6 py-3 rounded-full bg-neutral-100 text-neutral-900 text-sm font-medium hover:bg-white transition-colors active:scale-95"
            >
              Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}