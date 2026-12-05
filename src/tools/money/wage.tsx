import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { formatGBP, parseNumber } from "../../lib/format.ts";
import { wages } from "../../lib/money.ts";

export default function WageConverter() {
  const [hourly, setHourly] = useState("15");
  const [hours, setHours] = useState("37.5");
  const [days, setDays] = useState("5");
  const rate = parseNumber(hourly);
  const week = parseNumber(hours);
  const dayCount = parseNumber(days);
  const result = rate != null && week != null && dayCount != null && rate >= 0 && week >= 0 && dayCount > 0 ? wages(rate, week, dayCount) : null;
  return (
    <div className="stack">
      <TextField id="hourly" label="Pay per hour (£)" inputMode="decimal" value={hourly} onChange={setHourly} />
      <TextField id="hours" label="Hours each week" inputMode="decimal" value={hours} onChange={setHours} hint="37.5 is a common full-time week." />
      <TextField id="days" label="Days each week" inputMode="decimal" value={days} onChange={setDays} />
      {result ? (
        <div className="result" data-testid="result">
          <span className="muted">Each year</span>
          <strong className="big">{formatGBP(result.yearly)}</strong>
          <p>Month {formatGBP(result.monthly)}</p>
          <p>Week {formatGBP(result.weekly)}</p>
          <p>Day {formatGBP(result.daily)}</p>
        </div>
      ) : <p className="error" role="alert">Type an hourly rate and the hours.</p>}
      <p className="notice">This is pay before tax. It assumes 52 weeks, with no unpaid leave.</p>
    </div>
  );
}
