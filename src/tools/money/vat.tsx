import { useState } from "react";
import { SelectField, TextField } from "../../components/controls.tsx";
import { ukTax } from "../../config/uk-tax-2026-27.ts";
import { formatGBP, parseNumber } from "../../lib/format.ts";
import { addVat, removeVat } from "../../lib/money.ts";

export default function VatCalculator() {
  const [amount, setAmount] = useState("100");
  const [mode, setMode] = useState("exclude");
  const [rateId, setRateId] = useState("standard");
  const [custom, setCustom] = useState("12.5");
  const value = parseNumber(amount);
  const selected = ukTax.vat.find((item) => item.id === rateId);
  const rate = rateId === "custom" ? parseNumber(custom) : selected?.rate ?? 20;
  const result = value != null && rate != null && rate >= 0 ? (mode === "exclude" ? addVat(value, rate) : removeVat(value, rate)) : null;

  return (
    <div className="stack">
      <TextField id="amount" label="Amount (£)" inputMode="decimal" value={amount} onChange={setAmount} />
      <SelectField id="mode" label="This amount" value={mode} onChange={setMode} options={[{ value: "exclude", label: "Does not include VAT" }, { value: "include", label: "Already includes VAT" }]} />
      <SelectField id="rate" label="VAT rate" value={rateId} onChange={setRateId} options={[...ukTax.vat.map((item) => ({ value: item.id, label: item.label })), { value: "custom", label: "A different rate" }]} />
      {rateId === "custom" ? <TextField id="custom" label="Custom rate (%)" inputMode="decimal" value={custom} onChange={setCustom} /> : null}
      {result ? (
        <div className="result" data-testid="result">
          <span className="muted">Price including VAT</span>
          <strong className="big">{formatGBP(result.gross)}</strong>
          <p>Net {formatGBP(result.net)}</p>
          <p>VAT {formatGBP(result.vat)}</p>
        </div>
      ) : <p className="error" role="alert">Type an amount to see the VAT.</p>}
      <p className="notice">UK VAT for {ukTax.year}: standard {ukTax.vat[0]?.rate}%, reduced {ukTax.vat[1]?.rate}%, and 0%. Choose “A different rate” if you need another percentage.</p>
    </div>
  );
}
