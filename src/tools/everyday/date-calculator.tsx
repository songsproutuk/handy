import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { addDays, daysBetween, formatLongUK, formatUKDate, parseISODate } from "../../lib/dates.ts";
import { parseNumber } from "../../lib/format.ts";

export default function DateCalculator() {
  const [mode, setMode] = useState<"add" | "between">("add");
  const [start, setStart] = useState("2026-01-01");
  const [days, setDays] = useState("10");
  const [direction, setDirection] = useState("add");
  const [end, setEnd] = useState("2026-01-11");
  const from = parseISODate(start);
  const to = parseISODate(end);
  const count = parseNumber(days);
  return (
    <div className="stack">
      <div className="segmented">
        <button type="button" aria-pressed={mode === "add"} onClick={() => setMode("add")}>Add days</button>
        <button type="button" aria-pressed={mode === "between"} onClick={() => setMode("between")}>Days between</button>
      </div>
      <label className="field">Start date
        <input type="date" aria-label="Start date" value={start} onChange={(event) => setStart(event.target.value)} />
      </label>
      {mode === "add" ? (
        <>
          <TextField id="days" label="Days" inputMode="numeric" value={days} onChange={setDays} />
          <div className="segmented">
            <button type="button" aria-pressed={direction === "add"} onClick={() => setDirection("add")}>Add</button>
            <button type="button" aria-pressed={direction === "subtract"} onClick={() => setDirection("subtract")}>Take away</button>
          </div>
        </>
      ) : (
        <label className="field">End date
          <input type="date" aria-label="End date" value={end} onChange={(event) => setEnd(event.target.value)} />
        </label>
      )}
      <div className="result" data-testid="result">
        {mode === "add" && from && count != null ? (
          <>
            <strong className="big">{formatUKDate(addDays(from, direction === "add" ? count : -count))}</strong>
            <p>{formatLongUK(addDays(from, direction === "add" ? count : -count))}</p>
          </>
        ) : null}
        {mode === "between" && from && to ? (
          <>
            <strong className="big">{Math.abs(daysBetween(from, to))} days</strong>
            <p>{formatUKDate(from)} to {formatUKDate(to)}</p>
          </>
        ) : null}
        {(mode === "add" && !from) || (mode === "between" && (!from || !to)) ? <p>Choose a real date.</p> : null}
      </div>
      <p className="notice">Dates are shown as day/month/year.</p>
    </div>
  );
}
