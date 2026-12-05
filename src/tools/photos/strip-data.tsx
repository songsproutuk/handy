import { useState } from "react";
import { DownloadLink, FilePicker, GoButton } from "../../components/controls.tsx";
import { formatBytes, stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";
import { usePhoto } from "../../components/photo-action.tsx";

type Found = { label: string; value: string };

export default function StripPhotoData() {
  const photo = usePhoto();
  const [found, setFound] = useState<Found[]>([]);
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState<{ url: string; name: string; summary: string } | null>(null);

  async function inspect(file: File) {
    setChecked(false);
    setFound([]);
    const exifr = await import("exifr");
    const [gps, tags] = await Promise.all([
      exifr.default.gps(file).catch(() => null),
      exifr.default.parse(file, { pick: ["Make", "Model", "DateTimeOriginal"] }).catch(() => null),
    ]);
    const rows: Found[] = [];
    if (gps && typeof gps.latitude === "number") rows.push({ label: "Location", value: `${gps.latitude.toFixed(4)}, ${gps.longitude.toFixed(4)}` });
    const camera = [tags?.Make, tags?.Model].filter(Boolean).join(" ");
    if (camera) rows.push({ label: "Camera", value: String(camera) });
    if (tags?.DateTimeOriginal) rows.push({ label: "Taken", value: String(tags.DateTimeOriginal) });
    setFound(rows);
    setChecked(true);
  }

  async function save() {
    if (!photo.image || !photo.file) return;
    const { canvas, ctx } = makeCanvas(photo.image.naturalWidth, photo.image.naturalHeight);
    ctx.drawImage(photo.image, 0, 0);
    const blob = await canvasToBlob(canvas, "image/jpeg", 0.92);
    const url = URL.createObjectURL(blob);
    setResult({
      url,
      name: `${stem(photo.file.name)}-clean.jpg`,
      summary: `Clean copy · ${formatBytes(blob.size)}. Camera details are not copied across.`,
    });
  }

  return (
    <div className="stack">
      <FilePicker
        label={photo.file ? photo.file.name : "Choose a photo"}
        accept="image/jpeg,image/png,image/webp,image/*"
        onFiles={(files) => {
          const file = files[0];
          setResult(null);
          if (!file) return;
          void photo.onFile(file);
          void inspect(file);
        }}
      />
      {photo.url ? <img className="preview" alt="Your photo" src={photo.url} /> : null}
      {checked ? (
        <div className="result" data-testid="exif">
          {found.length === 0 ? <p>No hidden camera, location or date data was found. You can still save a fresh copy.</p> : (
            <ul>
              {found.map((item) => <li key={item.label}><strong>{item.label}:</strong> {item.value}</li>)}
            </ul>
          )}
        </div>
      ) : null}
      {photo.error ? <p className="error" role="alert">{photo.error}</p> : null}
      <GoButton disabled={!photo.image} onClick={() => void save()}>Save a clean copy</GoButton>
      {result ? (
        <div className="result stack" data-testid="result">
          <p>{result.summary}</p>
          <DownloadLink href={result.url} filename={result.name}>Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">Handy redraws the picture, which drops the hidden data. The photo itself is not uploaded.</p>
    </div>
  );
}
