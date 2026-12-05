import { useEffect, useRef, useState } from "react";
import { GoButton, TextField } from "../../components/controls.tsx";

export default function Timer() {
  const [minutes, setMinutes] = useState("0");
  const [seconds, setSeconds] = useState("5");
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const endAt = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const remaining = Math.max(0, endAt.current - Date.now());
      setLeft(remaining);
      if (remaining <= 0) {
        setRunning(false);
        setDone(true);
        beep();
        navigator.vibrate?.(200);
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [running]);

  function start() {
    const total = (Math.max(0, Number(minutes) || 0) * 60 + Math.max(0, Number(seconds) || 0)) * 1000;
    if (total <= 0) return;
    endAt.current = Date.now() + (left > 0 && !done ? left : total);
    setLeft(endAt.current - Date.now());
    setDone(false);
    setRunning(true);
  }

  const show = left > 0 ? left : done ? 0 : (Math.max(0, Number(minutes) || 0) * 60 + Math.max(0, Number(seconds) || 0)) * 1000;

  return (
    <div className="stack">
      <div className="segmented">
        {[1, 3, 5, 10].map((preset) => (
          <button key={preset} type="button" onClick={() => { setRunning(false); setDone(false); setLeft(0); setMinutes(String(preset)); setSeconds("0"); }}>{preset} min</button>
        ))}
      </div>
      <div className="field-row">
        <TextField id="minutes" label="Minutes" type="number" inputMode="numeric" min={0} value={minutes} onChange={(value) => { setMinutes(value); setLeft(0); setDone(false); }} />
        <TextField id="seconds" label="Seconds" type="number" inputMode="numeric" min={0} max={59} value={seconds} onChange={(value) => { setSeconds(value); setLeft(0); setDone(false); }} />
      </div>
      <p className="clock" data-testid="display">{formatClock(show)}</p>
      <div className="button-row">
        <GoButton onClick={() => (running ? setRunning(false) : start())}>{running ? "Pause" : "Start"}</GoButton>
        <GoButton className="stop" onClick={() => { setRunning(false); setDone(false); setLeft(0); }}>Reset</GoButton>
      </div>
      {done ? <p className="result" data-testid="result" role="status">Time’s up</p> : null}
    </div>
  );
}

function formatClock(ms: number) {
  const total = Math.ceil(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function beep() {
  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 880;
    gain.gain.value = 0.05;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.25);
  } catch {
    // A silent timer is still a timer.
  }
}
