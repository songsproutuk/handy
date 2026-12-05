import { useState } from "react";
import { SelectField, TextField } from "../../components/controls.tsx";
import { formatNumber, parseNumber } from "../../lib/format.ts";
import { litresToMpgUk, litresToMpgUs, mpgUkToLitres, mpgUsToLitres } from "../../lib/units.ts";

export default function FuelEconomy() {
  const [raw, setRaw] = useState("40");
  const [from, setFrom] = useState("mpguk");
  const value = parseNumber(raw);
  const litres = value != null && value > 0
    ? from === "mpguk" ? mpgUkToLitres(value) : from === "mpgus" ? mpgUsToLitres(value) : from === "kml" ? 100 / value : value
    : null;
  return (
    <div className="stack">
      <TextField id="fuel" label="Amount" inputMode="decimal" value={raw} onChange={setRaw} />
      <SelectField id="fuel-from" label="From" value={from} onChange={setFrom} options={[
        { value: "mpguk", label: "Miles per UK gallon" },
        { value: "mpgus", label: "Miles per US gallon" },
        { value: "l100", label: "Litres per 100 km" },
        { value: "kml", label: "Kilometres per litre" },
      ]} />
      {litres == null ? <p className="error" role="alert">Type a number above zero.</p> : (
        <div className="result" data-testid="result">
          <p><strong>{formatNumber(litresToMpgUk(litres))}</strong> miles per UK gallon</p>
          <p><strong>{formatNumber(litres)}</strong> litres per 100 km</p>
          <p><strong>{formatNumber(litresToMpgUs(litres))}</strong> miles per US gallon</p>
          <p><strong>{formatNumber(100 / litres)}</strong> kilometres per litre</p>
        </div>
      )}
      <p className="notice">UK gallons are larger than US gallons, so a UK mpg figure looks higher for the same car.</p>
    </div>
  );
}
