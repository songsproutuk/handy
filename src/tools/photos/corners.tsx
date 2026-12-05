import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { PhotoAction } from "../../components/photo-action.tsx";
import { stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas, roundedPath } from "../../lib/images.ts";

export default function RoundCorners() {
  const [radius, setRadius] = useState("48");
  return (
    <PhotoAction
      action="Round the corners"
      run={async (image, file) => {
        const { canvas, ctx } = makeCanvas(image.naturalWidth, image.naturalHeight);
        roundedPath(ctx, canvas.width, canvas.height, Number(radius) || 0);
        ctx.clip();
        ctx.drawImage(image, 0, 0);
        const blob = await canvasToBlob(canvas, "image/png");
        return { blob, filename: `${stem(file.name)}-rounded.png`, summary: `${canvas.width} × ${canvas.height}, saved as PNG so the corners stay clear` };
      }}
    >
      <TextField id="radius" label="Corner curve in pixels" type="number" inputMode="numeric" min={0} value={radius} onChange={setRadius} />
    </PhotoAction>
  );
}
