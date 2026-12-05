import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { PhotoAction } from "../../components/photo-action.tsx";
import { stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

export default function BorderPhoto() {
  const [thickness, setThickness] = useState("24");
  const [colour, setColour] = useState("#241C18");
  return (
    <PhotoAction
      action="Add border"
      run={async (image, file) => {
        const border = Math.max(0, Math.min(400, Math.round(Number(thickness) || 0)));
        const { canvas, ctx } = makeCanvas(image.naturalWidth + border * 2, image.naturalHeight + border * 2);
        ctx.fillStyle = colour;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, border, border);
        const blob = await canvasToBlob(canvas, "image/png");
        return { blob, filename: `${stem(file.name)}-border.png`, summary: `${canvas.width} × ${canvas.height}` };
      }}
    >
      <TextField id="thickness" label="Thickness in pixels" type="number" inputMode="numeric" min={0} max={400} value={thickness} onChange={setThickness} />
      <label className="field">Colour
        <input aria-label="Border colour" type="color" value={colour} onChange={(event) => setColour(event.target.value)} />
      </label>
    </PhotoAction>
  );
}
