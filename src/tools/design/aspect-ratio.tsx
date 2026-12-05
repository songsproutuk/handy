import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { gcd } from "../../lib/colour.ts";
import { formatNumber, parseNumber } from "../../lib/format.ts";

const presets = [
  ["1:1", 1, 1],
  ["4:5", 4, 5],
  ["16:9", 16, 9],
  ["A4", 210, 297],
  ["Passport", 35, 45],
] as const;

export default function AspectRatio() {
  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("1080");
  const w = parseNumber(width);
  const h = parseNumber(height);
  const divisor = w && h ? gcd(w, h) : 1;
  return (
    <div className="stack">
      <div className="segmented">
        {presets.map(([label, pw, ph]) => (
          <button key={label} type="button" onClick={() => { setWidth(String(pw)); setHeight(String(ph)); }}>{label}</button>
        ))}
      </div>
      <div className="field-row">
        <TextField id="ratio-w" label="Width" inputMode="decimal" value={width} onChange={setWidth} />
        <TextField id="ratio-h" label="Height" inputMode="decimal" value={height} onChange={setHeight} />
      </div>
      {w && h && w > 0 && h > 0 ? (
        <div className="result" data-testid="result">
          <strong className="big">{w / divisor} : {h / divisor}</strong>
          <p>If the width is 1000, the height is {formatNumber((1000 * h) / w)}.</p>
        </div>
      ) : <p className="error" role="alert">Type a width and a height.</p>}
    </div>
  );
}
