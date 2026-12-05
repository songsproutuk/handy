import { useState } from "react";
import { GoButton } from "../../components/controls.tsx";
import { PhotoAction } from "../../components/photo-action.tsx";
import { stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

export default function RotatePhoto() {
  const [quarter, setQuarter] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);
  return (
    <PhotoAction
      action="Save picture"
      run={async (image, file) => {
        const turned = quarter % 2 === 1;
        const width = turned ? image.naturalHeight : image.naturalWidth;
        const height = turned ? image.naturalWidth : image.naturalHeight;
        const { canvas, ctx } = makeCanvas(width, height);
        ctx.translate(width / 2, height / 2);
        ctx.rotate((quarter * Math.PI) / 2);
        ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
        ctx.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);
        const blob = await canvasToBlob(canvas, "image/png");
        return { blob, filename: `${stem(file.name)}-turned.png`, summary: `${width} × ${height}` };
      }}
    >
      <div className="button-row">
        <GoButton className="stop" onClick={() => setQuarter((value) => (value + 3) % 4)}>Turn left</GoButton>
        <GoButton className="stop" onClick={() => setQuarter((value) => (value + 1) % 4)}>Turn right</GoButton>
        <GoButton className="stop" onClick={() => setFlipX((value) => !value)}>Flip sideways</GoButton>
        <GoButton className="stop" onClick={() => setFlipY((value) => !value)}>Flip vertically</GoButton>
      </div>
      <p className="muted">Turns so far: {quarter * 90}°. {flipX ? "Flipped sideways. " : ""}{flipY ? "Flipped vertically." : ""}</p>
    </PhotoAction>
  );
}
