import { useState } from "react";
import { TextField } from "../../components/controls.tsx";
import { PhotoAction } from "../../components/photo-action.tsx";
import { formatBytes, stem } from "../../lib/format.ts";
import { canvasToBlob, fittedSize, makeCanvas } from "../../lib/images.ts";

export default function CompressPhoto() {
  const [quality, setQuality] = useState("75");
  return (
    <PhotoAction
      action="Compress"
      run={async (image, file) => {
        const size = fittedSize(image.naturalWidth, image.naturalHeight, 2560);
        const { canvas, ctx } = makeCanvas(size.width, size.height);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        const amount = Math.min(95, Math.max(40, Number(quality) || 75)) / 100;
        const blob = await canvasToBlob(canvas, "image/jpeg", amount);
        return {
          blob,
          filename: `${stem(file.name)}-small.jpg`,
          summary: `${canvas.width} × ${canvas.height} · ${formatBytes(file.size)} is now ${formatBytes(blob.size)}`,
        };
      }}
    >
      <TextField id="quality" label="Quality" type="number" inputMode="numeric" min={40} max={95} value={quality} onChange={setQuality} hint="40 is tiny, 95 is close to the original. 75 is a good start." />
    </PhotoAction>
  );
}
