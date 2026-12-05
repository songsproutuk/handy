import { useState } from "react";
import { DownloadLink, GoButton, SelectField } from "../../components/controls.tsx";
import { usePhoto } from "../../components/photo-action.tsx";
import { FilePicker } from "../../components/controls.tsx";
import { postSizes } from "../../config/social.ts";
import { stem } from "../../lib/format.ts";
import { canvasToBlob, drawCover, makeCanvas } from "../../lib/images.ts";

export default function FitPhoto() {
  const photo = usePhoto();
  const [preset, setPreset] = useState<string>(postSizes[0]?.id ?? "ig-post");
  const [mode, setMode] = useState<"cover" | "contain">("cover");
  const [background, setBackground] = useState("#FFFFFF");
  const [result, setResult] = useState<{ url: string; name: string; summary: string } | null>(null);
  const size = postSizes.find((item) => item.id === preset) ?? postSizes[0];

  async function run() {
    if (!photo.image || !photo.file || !size) return;
    const { canvas, ctx } = makeCanvas(size.width, size.height);
    drawCover(ctx, photo.image, photo.image.naturalWidth, photo.image.naturalHeight, size.width, size.height, mode, background);
    const blob = await canvasToBlob(canvas, "image/jpeg", 0.92);
    setResult({
      url: URL.createObjectURL(blob),
      name: `${stem(photo.file.name)}-${size.width}x${size.height}.jpg`,
      summary: `${size.name} · ${size.width} × ${size.height}`,
    });
  }

  return (
    <div className="stack">
      <FilePicker label={photo.file ? photo.file.name : "Choose a photo"} accept="image/*" onFiles={(files) => { setResult(null); void photo.onFile(files[0] ?? null); }} />
      {photo.url ? <img className="preview" alt="Your photo" src={photo.url} /> : null}
      <SelectField id="preset" label="Post size" value={preset} onChange={setPreset} options={postSizes.map((item) => ({ value: item.id, label: `${item.name} (${item.width}×${item.height})` }))} />
      <div className="segmented">
        <button type="button" aria-pressed={mode === "cover"} onClick={() => setMode("cover")}>Fill the frame</button>
        <button type="button" aria-pressed={mode === "contain"} onClick={() => setMode("contain")}>Fit the whole photo</button>
      </div>
      {mode === "contain" ? (
        <label className="field">Background
          <input aria-label="Background colour" type="color" value={background} onChange={(event) => setBackground(event.target.value)} />
        </label>
      ) : null}
      {photo.error ? <p className="error" role="alert">{photo.error}</p> : null}
      <GoButton disabled={!photo.image} onClick={() => void run()}>Fit the photo</GoButton>
      {result ? (
        <div className="result stack" data-testid="result">
          <img className="preview" alt="Fitted photo" src={result.url} />
          <p>{result.summary}</p>
          <DownloadLink href={result.url} filename={result.name}>Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">Fill crops the middle. Fit keeps the whole photo and pads the edges. Nothing is uploaded.</p>
    </div>
  );
}
