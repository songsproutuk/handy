import { useState } from "react";
import { SelectField, TextField } from "../../components/controls.tsx";
import { PhotoAction } from "../../components/photo-action.tsx";
import { formatBytes, stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

const types = [
  { value: "image/jpeg", label: "JPEG", ext: "jpg" },
  { value: "image/png", label: "PNG", ext: "png" },
  { value: "image/webp", label: "WebP", ext: "webp" },
];

export default function ConvertPhoto() {
  const [type, setType] = useState("image/png");
  const [quality, setQuality] = useState("85");
  const chosen = types.find((item) => item.value === type) ?? types[1];
  return (
    <PhotoAction
      action="Convert"
      run={async (image, file) => {
        const { canvas, ctx } = makeCanvas(image.naturalWidth, image.naturalHeight);
        if (chosen?.value === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(image, 0, 0);
        const blob = await canvasToBlob(canvas, chosen?.value ?? "image/png", Number(quality) / 100);
        return {
          blob,
          filename: `${stem(file.name)}.${chosen?.ext ?? "png"}`,
          summary: `${chosen?.label ?? "PNG"} · ${canvas.width} × ${canvas.height} · ${formatBytes(blob.size)}`,
        };
      }}
    >
      <SelectField id="format" label="Save as" value={type} onChange={setType} options={types.map((item) => ({ value: item.value, label: item.label }))} />
      {type !== "image/png" ? <TextField id="quality" label="Quality" type="number" inputMode="numeric" min={40} max={100} value={quality} onChange={setQuality} /> : null}
    </PhotoAction>
  );
}
