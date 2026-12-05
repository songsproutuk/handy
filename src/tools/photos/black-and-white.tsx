import { PhotoAction } from "../../components/photo-action.tsx";
import { stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

export default function BlackAndWhite() {
  return (
    <PhotoAction
      action="Make black and white"
      run={async (image, file) => {
        const { canvas, ctx } = makeCanvas(image.naturalWidth, image.naturalHeight);
        ctx.filter = "grayscale(1)";
        ctx.drawImage(image, 0, 0);
        const blob = await canvasToBlob(canvas, "image/jpeg", 0.9);
        return { blob, filename: `${stem(file.name)}-bw.jpg`, summary: `${canvas.width} × ${canvas.height}` };
      }}
    />
  );
}
