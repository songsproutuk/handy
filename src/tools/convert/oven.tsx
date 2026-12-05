import { useState } from "react";
import { SelectField } from "../../components/controls.tsx";
import { gasMarks } from "../../lib/units.ts";

export default function OvenConverter() {
  const [mark, setMark] = useState("4");
  const chosen = gasMarks.find((item) => item.mark === mark) ?? gasMarks[5];
  return (
    <div className="stack">
      <SelectField id="gas" label="Gas mark" value={mark} onChange={setMark} options={gasMarks.map((item) => ({ value: item.mark, label: `Gas mark ${item.mark}` }))} />
      {chosen ? (
        <div className="result" data-testid="result">
          <strong className="big">{chosen.c}°C</strong>
          <p>Fan oven {chosen.fan}°C</p>
          <p>Cookbook Fahrenheit {chosen.f}°F</p>
        </div>
      ) : null}
      <p className="notice">From the usual UK cookbook chart: fan ovens are about 20°C lower, and the Fahrenheit figures are the rounded ones recipes print. Ovens vary.</p>
    </div>
  );
}
