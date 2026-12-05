import { useState } from "react";
import { GoButton, TextField } from "../../components/controls.tsx";
import { makePassword } from "../../lib/text.ts";

export default function PasswordGenerator() {
  const [length, setLength] = useState("16");
  const [lower, setLower] = useState(true);
  const [upper, setUpper] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [avoid, setAvoid] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function generate() {
    setCopied(false);
    try {
      setPassword(makePassword(Math.min(64, Math.max(8, Math.round(Number(length) || 16))), { lower, upper, numbers, symbols, avoidAmbiguous: avoid }));
      setError(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not make a password.");
    }
  }

  async function copy() {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
  }

  return (
    <div className="stack">
      <TextField id="length" label="Length" type="number" inputMode="numeric" min={8} max={64} value={length} onChange={setLength} />
      <Check label="Lower case letters" checked={lower} onChange={setLower} />
      <Check label="Upper case letters" checked={upper} onChange={setUpper} />
      <Check label="Numbers" checked={numbers} onChange={setNumbers} />
      <Check label="Symbols" checked={symbols} onChange={setSymbols} />
      <Check label="Skip characters that look alike, such as 0 and O" checked={avoid} onChange={setAvoid} />
      <GoButton onClick={generate}>Generate</GoButton>
      {error ? <p className="error" role="alert">{error}</p> : null}
      {password ? (
        <div className="result stack" data-testid="result">
          <strong className="big" style={{ fontFamily: "ui-monospace, monospace", fontSize: "1.4rem" }}>{password}</strong>
          <GoButton className="stop" onClick={() => void copy()}>{copied ? "Copied" : "Copy"}</GoButton>
        </div>
      ) : null}
      <p className="notice">The password is made on this phone and is not saved.</p>
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      {label}
    </label>
  );
}
