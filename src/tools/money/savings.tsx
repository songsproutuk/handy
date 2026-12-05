import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { formatGBP, parseNumber } from "../../lib/format.ts";
import { futureSavings } from "../../lib/money.ts";

export default function SavingsGrowth() {
  const [initial, setInitial] = useState("1000");
  const [monthly, setMonthly] = useState("100");
  const [rate, setRate] = useState("4");
  const [years, setYears] = useState("2");
  const start = parseNumber(initial);
  const add = parseNumber(monthly);
  const interest = parseNumber(rate);
  const term = parseNumber(years);
  const result = start != null && add != null && interest != null && term != null && term >= 0 ? futureSavings(Math.max(0, start), Math.max(0, add), Math.max(0, interest), term) : null;
  const paid = start != null && add != null && term != null ? start + add * Math.round(term * 12) : 0;
  return (
    <div className="stack">
      <TextField id="start" label="Starting amount (£)" inputMode="decimal" value={initial} onChange={setInitial} />
      <TextField id="monthly" label="Added each month (£)" inputMode="decimal" value={monthly} onChange={setMonthly} />
      <TextField id="interest" label="Interest each year (%)" inputMode="decimal" value={rate} onChange={setRate} />
      <TextField id="save-years" label="Years" inputMode="decimal" value={years} onChange={setYears} />
      {result != null ? (
        <div className="result" data-testid="result">
          <span className="muted">Could grow to</span>
          <strong className="big">{formatGBP(result)}</strong>
          <p>You would have paid in about {formatGBP(paid)}.</p>
        </div>
      ) : <p className="error" role="alert">Type the amounts and the rate.</p>}
      <p className="notice">Interest is compounded monthly. It is an estimate, not a forecast, and tax on interest is not included.</p>
    </div>
  );
}
