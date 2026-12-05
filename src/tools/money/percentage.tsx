import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { formatNumber, parseNumber } from "../../lib/format.ts";
import { percentChange, percentOf, whatPercent } from "../../lib/money.ts";

export default function Percentages() {
  const [mode, setMode] = useState<"of" | "what" | "change">("of");
  const [a, setA] = useState("20");
  const [b, setB] = useState("80");
  const left = parseNumber(a);
  const right = parseNumber(b);
  let answer = "Type both numbers.";
  if (left != null && right != null) {
    if (mode === "of") answer = `${formatNumber(left)}% of ${formatNumber(right)} is ${formatNumber(percentOf(left, right))}`;
    if (mode === "what") {
      const value = whatPercent(left, right);
      answer = value == null ? "The second number can’t be zero." : `${formatNumber(left)} is ${formatNumber(value)}% of ${formatNumber(right)}`;
    }
    if (mode === "change") {
      const value = percentChange(left, right);
      answer = value == null ? "The starting number can’t be zero." : `From ${formatNumber(left)} to ${formatNumber(right)} is a ${value >= 0 ? "rise" : "fall"} of ${formatNumber(Math.abs(value))}%`;
    }
  }
  return (
    <div className="stack">
      <div className="segmented">
        <button type="button" aria-pressed={mode === "of"} onClick={() => setMode("of")}>Percent of</button>
        <button type="button" aria-pressed={mode === "what"} onClick={() => setMode("what")}>What percent</button>
        <button type="button" aria-pressed={mode === "change"} onClick={() => setMode("change")}>Change</button>
      </div>
      <div className="field-row">
        <TextField id="left" label={mode === "of" ? "Percent" : mode === "what" ? "Part" : "From"} inputMode="decimal" value={a} onChange={setA} />
        <TextField id="right" label={mode === "of" ? "Of this amount" : mode === "what" ? "Whole" : "To"} inputMode="decimal" value={b} onChange={setB} />
      </div>
      <p className="result" data-testid="result"><strong className="big">{answer}</strong></p>
    </div>
  );
}
