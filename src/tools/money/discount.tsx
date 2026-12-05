import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { formatGBP, formatNumber, parseNumber } from "../../lib/format.ts";
import { discountPrice, whatPercent } from "../../lib/money.ts";

export default function Discount() {
  const [was, setWas] = useState("50");
  const [percent, setPercent] = useState("20");
  const original = parseNumber(was);
  const off = parseNumber(percent);
  const result = original != null && off != null ? discountPrice(original, off) : null;
  const now = result ? original! - result.saving : null;
  const back = original != null && result ? whatPercent(result.saving, original) : null;
  return (
    <div className="stack">
      <TextField id="was" label="Original price (£)" inputMode="decimal" value={was} onChange={setWas} />
      <TextField id="off" label="Discount (%)" inputMode="decimal" value={percent} onChange={setPercent} />
      {result && now != null ? (
        <div className="result" data-testid="result">
          <span className="muted">You pay</span>
          <strong className="big">{formatGBP(result.now)}</strong>
          <p>You save {formatGBP(result.saving)}{back != null ? ` (${formatNumber(back)}%)` : ""}</p>
        </div>
      ) : <p className="error" role="alert">Type the original price and the discount.</p>}
    </div>
  );
}
