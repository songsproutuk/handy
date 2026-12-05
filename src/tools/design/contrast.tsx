import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { contrastRatio, hexToRgb } from "../../lib/colour.ts";
import { formatNumber } from "../../lib/format.ts";

export default function ContrastChecker() {
  const [foreground, setForeground] = useState("#241C18");
  const [background, setBackground] = useState("#FFFFFF");
  const ratio = contrastRatio(foreground, background);
  const front = hexToRgb(foreground);
  const back = hexToRgb(background);
  return (
    <div className="stack">
      <TextField id="fg" label="Text colour" value={foreground} onChange={setForeground} />
      <TextField id="bg" label="Background colour" value={background} onChange={setBackground} />
      {ratio == null || !front || !back ? <p className="error" role="alert">Use colours like #241C18 and #FFFFFF.</p> : (
        <div className="result stack" data-testid="result">
          <p style={{ background: background, color: foreground, padding: 16, borderRadius: 12, fontSize: 18 }}>The quick brown fox jumps over the lazy dog.</p>
          <strong className="big">{formatNumber(ratio, 2)} : 1</strong>
          <p>{plain(ratio)}</p>
          <p>{ratio >= 4.5 ? "Passes" : "Fails"} the usual small-text check (4.5:1).</p>
          <p>{ratio >= 3 ? "Passes" : "Fails"} the large-text check (3:1).</p>
        </div>
      )}
    </div>
  );
}

function plain(ratio: number) {
  if (ratio >= 7) return "Easy to read, even for small text.";
  if (ratio >= 4.5) return "Fine for normal text.";
  if (ratio >= 3) return "Only fine for large, bold text.";
  return "Too faint. Pick a stronger mix.";
}
