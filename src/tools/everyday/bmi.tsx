import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { formatNumber, parseNumber } from "../../lib/format.ts";

export default function BmiCalculator() {
  const [mode, setMode] = useState<"metric" | "imperial">("metric");
  const [cm, setCm] = useState("170");
  const [kg, setKg] = useState("70");
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("7");
  const [stone, setStone] = useState("11");
  const [pounds, setPounds] = useState("0");
  const heightCm = mode === "metric"
    ? parseNumber(cm)
    : ((parseNumber(feet) ?? 0) * 12 + (parseNumber(inches) ?? 0)) * 2.54;
  const weightKg = mode === "metric"
    ? parseNumber(kg)
    : ((parseNumber(stone) ?? 0) * 14 + (parseNumber(pounds) ?? 0)) * 0.45359237;
  const bmi = heightCm && weightKg && heightCm > 0 ? weightKg / ((heightCm / 100) ** 2) : null;
  return (
    <div className="stack">
      <div className="segmented">
        <button type="button" aria-pressed={mode === "metric"} onClick={() => setMode("metric")}>Centimetres and kg</button>
        <button type="button" aria-pressed={mode === "imperial"} onClick={() => setMode("imperial")}>Feet and stone</button>
      </div>
      {mode === "metric" ? (
        <div className="field-row">
          <TextField id="cm" label="Height (cm)" inputMode="decimal" value={cm} onChange={setCm} />
          <TextField id="kg" label="Weight (kg)" inputMode="decimal" value={kg} onChange={setKg} />
        </div>
      ) : (
        <>
          <div className="field-row">
            <TextField id="feet" label="Feet" inputMode="decimal" value={feet} onChange={setFeet} />
            <TextField id="inches" label="Inches" inputMode="decimal" value={inches} onChange={setInches} />
          </div>
          <div className="field-row">
            <TextField id="stone" label="Stone" inputMode="decimal" value={stone} onChange={setStone} />
            <TextField id="pounds" label="Pounds" inputMode="decimal" value={pounds} onChange={setPounds} />
          </div>
        </>
      )}
      {bmi == null ? <p className="error" role="alert">Type a height and a weight.</p> : (
        <div className="result" data-testid="result">
          <strong className="big">{formatNumber(bmi, 1)}</strong>
          <p>{band(bmi)}</p>
        </div>
      )}
      <p className="notice">BMI is only a rough guide. It doesn’t know about muscle, age or health, and it is not medical advice.</p>
    </div>
  );
}

function band(bmi: number) {
  if (bmi < 18.5) return "Below the usual healthy range (under 18.5).";
  if (bmi < 25) return "In the usual healthy range (18.5 to 24.9).";
  if (bmi < 30) return "Above the usual healthy range (25 to 29.9).";
  return "Well above the usual healthy range (30 or more).";
}
