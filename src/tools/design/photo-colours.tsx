import { useState } from "react";
import { FilePicker } from "../../components/controls.tsx";
import { rgbToHex } from "../../lib/colour.ts";
import { loadImage, makeCanvas } from "../../lib/images.ts";

export default function PhotoColours() {
  const [colours, setColours] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function read(file: File) {
    setError(null);
    try {
      const { image } = await loadImage(file);
      const width = 48;
      const height = Math.max(1, Math.round((width * image.naturalHeight) / image.naturalWidth));
      const { ctx } = makeCanvas(width, height);
      ctx.drawImage(image, 0, 0, width, height);
      const data = ctx.getImageData(0, 0, width, height).data;
      const buckets = new Map<string, { n: number; r: number; g: number; b: number }>();
      for (let index = 0; index < data.length; index += 16) {
        if ((data[index + 3] ?? 0) < 200) continue;
        const key = `${(data[index] ?? 0) >> 4},${(data[index + 1] ?? 0) >> 4},${(data[index + 2] ?? 0) >> 4}`;
        const current = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
        current.n += 1;
        current.r += data[index] ?? 0;
        current.g += data[index + 1] ?? 0;
        current.b += data[index + 2] ?? 0;
        buckets.set(key, current);
      }
      setColours([...buckets.values()].sort((a, b) => b.n - a.n).slice(0, 6).map((bucket) => rgbToHex(bucket.r / bucket.n, bucket.g / bucket.n, bucket.b / bucket.n)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not read that picture.");
    }
  }

  return (
    <div className="stack">
      <FilePicker label="Choose a photo" accept="image/*" onFiles={(files) => { const file = files[0]; if (file) void read(file); }} />
      {error ? <p className="error" role="alert">{error}</p> : null}
      {colours.length > 0 ? (
        <div className="swatches" data-testid="result">
          {colours.map((colour) => <div key={colour} className="swatch" style={{ background: colour }}>{colour}</div>)}
        </div>
      ) : null}
      <p className="notice">These are the colours that show up most. The picture is not uploaded.</p>
    </div>
  );
}
