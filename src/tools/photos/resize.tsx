import { useState } from "react";
import { GoButton, TextField } from "../../components/controls.tsx";
import { PhotoAction } from "../../components/photo-action.tsx";
import { stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

export default function ResizePhoto() {
  const [width, setWidth] = useState("800");
  const [height, setHeight] = useState("600");
  const [lock, setLock] = useState(true);
  const [ratio, setRatio] = useState(4 / 3);

  function setW(value: string) {
    setWidth(value);
    const next = Number(value);
    if (lock && next > 0 && ratio > 0) setHeight(String(Math.max(1, Math.round(next / ratio))));
  }
  function setH(value: string) {
    setHeight(value);
    const next = Number(value);
    if (lock && next > 0 && ratio > 0) setWidth(String(Math.max(1, Math.round(next * ratio))));
  }

  return (
    <PhotoAction
      action="Resize"
      onImage={(image) => {
        if (!image) return;
        setWidth(String(image.naturalWidth));
        setHeight(String(image.naturalHeight));
        setRatio(image.naturalWidth / image.naturalHeight);
      }}
      run={async (image, file) => {
        const w = Math.max(1, Math.min(8000, Math.round(Number(width) || image.naturalWidth)));
        const h = Math.max(1, Math.min(8000, Math.round(Number(height) || image.naturalHeight)));
        const { canvas, ctx } = makeCanvas(w, h);
        ctx.drawImage(image, 0, 0, w, h);
        const blob = await canvasToBlob(canvas, "image/png");
        return { blob, filename: `${stem(file.name)}-${w}x${h}.png`, summary: `${w} × ${h}` };
      }}
    >
      <div className="field-row">
        <TextField id="width" label="Width in pixels" type="number" inputMode="numeric" min={1} value={width} onChange={setW} />
        <TextField id="height" label="Height in pixels" type="number" inputMode="numeric" min={1} value={height} onChange={setH} />
      </div>
      <label className="check">
        <input type="checkbox" checked={lock} onChange={(event) => setLock(event.target.checked)} />
        Keep the shape
      </label>
      <div className="button-row">
        <QuietPreset label="UK passport" onClick={() => { setLock(false); setWidth("413"); setHeight("531"); }} />
        <QuietPreset label="1080 wide" onClick={() => setW("1080")} />
      </div>
      <p className="muted">A UK passport photo is 35 × 45 mm. 413 × 531 pixels is that size at 300 dpi. Check the full GOV.UK photo rules before you use it.</p>
    </PhotoAction>
  );
}

function QuietPreset({ label, onClick }: { label: string; onClick: () => void }) {
  return <GoButton className="stop" onClick={onClick}>{label}</GoButton>;
}
