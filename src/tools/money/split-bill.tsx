import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { formatGBP, parseNumber } from "../../lib/format.ts";
import { splitBill } from "../../lib/money.ts";

export default function SplitBill() {
  const [total, setTotal] = useState("90");
  const [people, setPeople] = useState("3");
  const [tip, setTip] = useState("0");
  const [round, setRound] = useState(false);
  const amount = parseNumber(total);
  const count = parseNumber(people);
  const tipPercent = parseNumber(tip) ?? 0;
  const result = amount != null && count != null && count >= 1 ? splitBill(amount, count, tipPercent, round) : null;
  return (
    <div className="stack">
      <TextField id="bill" label="Bill (£)" inputMode="decimal" value={total} onChange={setTotal} />
      <TextField id="people" label="People" type="number" inputMode="numeric" min={1} value={people} onChange={setPeople} />
      <TextField id="tip" label="Tip (%)" inputMode="decimal" value={tip} onChange={setTip} hint="Leave at 0 if you’re not adding one." />
      <label className="check">
        <input type="checkbox" checked={round} onChange={(event) => setRound(event.target.checked)} />
        Round each share up to the nearest 10p
      </label>
      {result ? (
        <div className="result" data-testid="result">
          <span className="muted">Each person pays</span>
          <strong className="big">{formatGBP(result.each)}</strong>
          {result.leftover > 0 ? <p>{formatGBP(result.leftover)} left over, so one person may need to add it.</p> : null}
          {result.extra > 0 ? <p>That’s {formatGBP(result.extra)} extra altogether, so nobody is short.</p> : null}
        </div>
      ) : <p className="error" role="alert">Type the bill and how many people.</p>}
    </div>
  );
}
