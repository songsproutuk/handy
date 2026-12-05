import { useState, type ReactNode } from "react";
import { SelectField, TextField } from "./controls.tsx";
import { formatNumber, parseNumber } from "../lib/format.ts";
import { convert, type Unit } from "../lib/units.ts";

export function UnitConverter({
  units,
  initial = units[0]?.id ?? "",
  start = "1",
  extra,
}: {
  units: Unit[];
  initial?: string;
  start?: string;
  extra?: (baseValue: number) => ReactNode;
}) {
  const [raw, setRaw] = useState(start);
  const [fromId, setFromId] = useState(initial);
  const from = units.find((unit) => unit.id === fromId) ?? units[0];
  const value = parseNumber(raw);
  const base = from && value != null ? from.toBase(value) : null;
  return (
    <div className="stack">
      <TextField id="amount" label="Amount" inputMode="decimal" value={raw} onChange={setRaw} />
      <SelectField id="from" label="From" value={from?.id ?? ""} onChange={setFromId} options={units.map((unit) => ({ value: unit.id, label: unit.label }))} />
      {base == null || !from ? <p className="error" role="alert">Type a number.</p> : (
        <div className="result stack" data-testid="result">
          {units.filter((unit) => unit.id !== from.id).map((unit) => (
            <p key={unit.id}><strong>{formatNumber(convert(value ?? 0, from, unit))}</strong> {unit.label.toLocaleLowerCase("en-GB")}</p>
          ))}
          {extra?.(base)}
        </div>
      )}
    </div>
  );
}
