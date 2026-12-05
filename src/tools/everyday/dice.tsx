import { useState } from "react";
import { GoButton, SelectField, TextField } from "../../components/controls.tsx";
import { secureInt } from "../../lib/text.ts";

export default function Dice() {
  const [count, setCount] = useState("2");
  const [sides, setSides] = useState("6");
  const [rolls, setRolls] = useState<number[]>([]);
  const [coin, setCoin] = useState("");

  function roll() {
    const dice = Math.min(12, Math.max(1, Math.round(Number(count) || 1)));
    const faces = Math.max(2, Math.round(Number(sides) || 6));
    setRolls(Array.from({ length: dice }, () => secureInt(faces) + 1));
    setCoin("");
  }

  const total = rolls.reduce((sum, roll) => sum + roll, 0);
  return (
    <div className="stack">
      <div className="field-row">
        <TextField id="count" label="How many dice" type="number" inputMode="numeric" min={1} max={12} value={count} onChange={setCount} />
        <SelectField id="sides" label="Sides" value={sides} onChange={setSides} options={["4", "6", "8", "10", "12", "20"].map((value) => ({ value, label: value }))} />
      </div>
      <GoButton onClick={roll}>Roll</GoButton>
      {rolls.length > 0 ? (
        <div className="result" data-testid="result">
          <strong className="big">{total}</strong>
          <p>{rolls.join(" + ")}</p>
        </div>
      ) : null}
      <GoButton className="stop" onClick={() => { setCoin(secureInt(2) === 0 ? "Heads" : "Tails"); setRolls([]); }}>Flip a coin</GoButton>
      {coin ? <p className="result" data-testid="coin"><strong className="big">{coin}</strong></p> : null}
    </div>
  );
}
