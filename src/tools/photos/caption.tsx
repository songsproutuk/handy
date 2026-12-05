import { useState } from "react";
import { SelectField, TextField } from "../../components/controls.tsx";
import { PhotoAction } from "../../components/photo-action.tsx";
import { stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

export default function CaptionPhoto() {
  const [text, setText] = useState("");
  const [place, setPlace] = useState("bottom");
  return (
    <PhotoAction
      action="Add caption"
      disabled={!text.trim()}
      run={async (image, file) => {
        const { canvas, ctx } = makeCanvas(image.naturalWidth, image.naturalHeight);
        ctx.drawImage(image, 0, 0);
        const size = Math.max(18, Math.round(image.naturalWidth / 18));
        ctx.font = `700 ${size}px "Fredoka Variable", sans-serif`;
        ctx.textAlign = "center";
        ctx.lineWidth = Math.max(4, size / 8);
        ctx.strokeStyle = "#241c18";
        ctx.fillStyle = "#ffffff";
        const y = place === "top" ? size + 16 : canvas.height - size;
        ctx.strokeText(text.trim(), canvas.width / 2, y);
        ctx.fillText(text.trim(), canvas.width / 2, y);
        const blob = await canvasToBlob(canvas, "image/png");
        return { blob, filename: `${stem(file.name)}-caption.png`, summary: "Caption added" };
      }}
    >
      <TextField id="caption" label="Caption" value={text} onChange={setText} />
      <SelectField id="place" label="Position" value={place} onChange={setPlace} options={[{ value: "bottom", label: "Along the bottom" }, { value: "top", label: "Along the top" }]} />
    </PhotoAction>
  );
}
