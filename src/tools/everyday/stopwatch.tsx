import { useEffect, useRef, useState } from "react";
import { GoButton } from "../../components/controls.tsx";

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const started = useRef(0);
  const base = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed(base.current + (Date.now() - started.current));
    }, 50);
    return () => window.clearInterval(id);
  }, [running]);

  function toggle() {
    if (running) {
      base.current += Date.now() - started.current;
      setElapsed(base.current);
      setRunning(false);
      return;
    }
    started.current = Date.now();
    setRunning(true);
  }

  return (
    <div className="stack">
      <p className="clock" data-testid="display">{format(elapsed)}</p>
      <div className="button-row">
        <GoButton onClick={toggle}>{running ? "Pause" : "Start"}</GoButton>
        <GoButton className="stop" disabled={!running && elapsed === 0} onClick={() => setLaps((current) => [...current, elapsed])}>Lap</GoButton>
      </div>
      <GoButton className="stop" onClick={() => { setRunning(false); setElapsed(0); base.current = 0; setLaps([]); }}>Reset</GoButton>
      {laps.length > 0 ? (
        <ol className="result" data-testid="result">
          {laps.map((lap, index) => <li key={`${lap}-${index}`}>Lap {index + 1}: {format(lap)}</li>)}
        </ol>
      ) : null}
    </div>
  );
}

function format(ms: number) {
  const total = Math.floor(ms / 10);
  const minutes = Math.floor(total / 6000);
  const seconds = Math.floor(total / 100) % 60;
  const cents = total % 100;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(cents).padStart(2, "0")}`;
}
