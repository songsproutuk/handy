import { useState } from "react";
import { GoButton, TextField } from "../../components/controls.tsx";
import { hexToRgb, rgbToHex, rgbToHsl } from "../../lib/colour.ts";

export default function ColourPicker() {
  const [hex, setHex] = useState("#3366CC");
  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;

  function fromPicker(value: string) {
    setHex(value.toUpperCase());
  }

  return (
    <div className="stack">
      <label className="field">Colour
        <input aria-label="Pick a colour" type="color" value={rgb ? rgbToHex(rgb.r, rgb.g, rgb.b) : "#3366CC"} onChange={(event) => fromPicker(event.target.value)} />
      </label>
      <TextField id="hex" label="HEX" value={hex} onChange={(value) => setHex(value.startsWith("#") ? value.toUpperCase() : `#${value.toUpperCase()}`)} />
      {rgb && hsl ? (
        <div className="result stack" data-testid="result">
          <div className="swatch" style={{ background: rgbToHex(rgb.r, rgb.g, rgb.b), color: hsl.l > 60 ? "#241c18" : "#fff" }}>{rgbToHex(rgb.r, rgb.g, rgb.b)}</div>
          <p>RGB {rgb.r}, {rgb.g}, {rgb.b}</p>
          <p>HSL {hsl.h}, {hsl.s}%, {hsl.l}%</p>
          <GoButton className="stop" onClick={() => void navigator.clipboard.writeText(rgbToHex(rgb.r, rgb.g, rgb.b))}>Copy HEX</GoButton>
        </div>
      ) : <p className="error" role="alert">Use a colour like #3366CC.</p>}
    </div>
  );
}
