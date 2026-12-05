import { useState } from "react";
import { SelectField, TextField } from "../../components/controls.tsx";
import { formatGBP, formatNumber, parseNumber } from "../../lib/format.ts";
import { unitBase, type PriceUnit } from "../../lib/money.ts";

const units = [
  { value: "g", label: "grams" },
  { value: "kg", label: "kilograms" },
  { value: "ml", label: "millilitres" },
  { value: "l", label: "litres" },
  { value: "each", label: "items" },
];

export default function UnitPrice() {
  const [aPrice, setAPrice] = useState("2");
  const [aQty, setAQty] = useState("200");
  const [aUnit, setAUnit] = useState<PriceUnit>("g");
  const [bPrice, setBPrice] = useState("3");
  const [bQty, setBQty] = useState("400");
  const [bUnit, setBUnit] = useState<PriceUnit>("g");
  const left = compare(aPrice, aQty, aUnit);
  const right = compare(bPrice, bQty, bUnit);
  const same = left && right && left.kind === right.kind;
  const winner = same && left && right ? (left.per <= right.per ? "A" : "B") : null;
  const label = left?.kind === "mass" ? "100g" : left?.kind === "volume" ? "litre" : "item";
  return (
    <div className="stack">
      <h2>Product A</h2>
      <Product price={aPrice} setPrice={setAPrice} qty={aQty} setQty={setAQty} unit={aUnit} setUnit={setAUnit} prefix="a" />
      <h2>Product B</h2>
      <Product price={bPrice} setPrice={setBPrice} qty={bQty} setQty={setBQty} unit={bUnit} setUnit={setBUnit} prefix="b" />
      <div className="result" data-testid="result">
        {!left || !right ? <p>Type a price and an amount for both.</p> : !same ? <p>Those units don’t compare. Use weight for both, volume for both, or items for both.</p> : (
          <>
            <strong className="big">{winner} is cheaper</strong>
            <p>A is {formatGBP(left.per)} per {label}. B is {formatGBP(right.per)} per {label}.</p>
          </>
        )}
      </div>
    </div>
  );
}

function Product({ price, setPrice, qty, setQty, unit, setUnit, prefix }: {
  price: string; setPrice: (value: string) => void; qty: string; setQty: (value: string) => void; unit: PriceUnit; setUnit: (value: PriceUnit) => void; prefix: string;
}) {
  return (
    <>
      <TextField id={`${prefix}-price`} label="Price (£)" inputMode="decimal" value={price} onChange={setPrice} />
      <div className="field-row">
        <TextField id={`${prefix}-qty`} label="Amount" inputMode="decimal" value={qty} onChange={setQty} />
        <SelectField id={`${prefix}-unit`} label="Unit" value={unit} onChange={(value) => setUnit(value as PriceUnit)} options={units} />
      </div>
    </>
  );
}

function compare(priceRaw: string, qtyRaw: string, unit: PriceUnit) {
  const price = parseNumber(priceRaw);
  const qty = parseNumber(qtyRaw);
  if (price == null || qty == null || qty <= 0 || price < 0) return null;
  const base = unitBase(qty, unit);
  if (base.base <= 0) return null;
  const perBase = price / base.base;
  const per = base.kind === "mass" ? perBase * 100 : base.kind === "volume" ? perBase * 1000 : perBase;
  return { kind: base.kind, per, text: formatNumber(per) };
}
