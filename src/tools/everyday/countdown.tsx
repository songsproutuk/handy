import { useEffect, useState } from "react";
import { daysBetween, formatLongUK, parseISODate, startOfToday } from "../../lib/dates.ts";

export default function Countdown() {
  const [value, setValue] = useState(() => {
    const target = new Date();
    target.setDate(target.getDate() + 10);
    const pad = (part: number) => String(part).padStart(2, "0");
    return `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(target.getDate())}`;
  });
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const date = parseISODate(value);
  const today = startOfToday();
  const days = date ? daysBetween(today, date) : null;
  return (
    <div className="stack">
      <label className="field">Date
        <input type="date" aria-label="Countdown date" value={value} onChange={(event) => setValue(event.target.value)} />
      </label>
      <div className="result" data-testid="result">
        {!date || days == null ? <p>Choose a real date.</p> : days > 0 ? (
          <>
            <strong className="big">{days} day{days === 1 ? "" : "s"}</strong>
            <p>until {formatLongUK(date)}</p>
          </>
        ) : days === 0 ? <strong className="big">That’s today</strong> : (
          <p>That was {Math.abs(days)} day{Math.abs(days) === 1 ? "" : "s"} ago, on {formatLongUK(date)}.</p>
        )}
        <p className="muted">Checked at {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</p>
      </div>
    </div>
  );
}
