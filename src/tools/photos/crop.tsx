import { useRef, useState, type PointerEvent } from "react";
import { DownloadLink, GoButton } from "../../components/controls.tsx";
import { usePhoto } from "../../components/photo-action.tsx";
import { FilePicker } from "../../components/controls.tsx";
import { formatBytes, stem } from "../../lib/format.ts";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

type Crop = { x: number; y: number; w: number; h: number };

export default function CropPhoto() {
  const photo = usePhoto();
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ mode: "move" | "resize"; sx: number; sy: number; start: Crop } | null>(null);
  const [crop, setCrop] = useState<Crop>({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
  const [result, setResult] = useState<{ url: string; name: string; summary: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  function applyAspect(aspect: number) {
    const image = photo.image;
    if (!image) return;
    const imageAspect = image.naturalWidth / image.naturalHeight;
    const target = aspect / imageAspect;
    let w = 0.92;
    let h = w / target;
    if (h > 0.92) {
      h = 0.92;
      w = h * target;
    }
    setCrop({ x: (1 - w) / 2, y: (1 - h) / 2, w, h });
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    const box = frame.current?.getBoundingClientRect();
    if (!current || !box) return;
    const dx = (event.clientX - current.sx) / box.width;
    const dy = (event.clientY - current.sy) / box.height;
    const start = current.start;
    if (current.mode === "move") {
      setCrop({
        ...start,
        x: clamp(start.x + dx, 0, 1 - start.w),
        y: clamp(start.y + dy, 0, 1 - start.h),
      });
    } else {
      setCrop({
        ...start,
        w: clamp(start.w + dx, 0.08, 1 - start.x),
        h: clamp(start.h + dy, 0.08, 1 - start.y),
      });
    }
  }

  async function save() {
    if (!photo.image || !photo.file) return;
    setError(null);
    const sw = Math.max(1, Math.round(crop.w * photo.image.naturalWidth));
    const sh = Math.max(1, Math.round(crop.h * photo.image.naturalHeight));
    const sx = Math.round(crop.x * photo.image.naturalWidth);
    const sy = Math.round(crop.y * photo.image.naturalHeight);
    const { canvas, ctx } = makeCanvas(sw, sh);
    ctx.drawImage(photo.image, sx, sy, sw, sh, 0, 0, sw, sh);
    const blob = await canvasToBlob(canvas, "image/png");
    const url = URL.createObjectURL(blob);
    setResult((previous) => {
      if (previous) URL.revokeObjectURL(previous.url);
      return { url, name: `${stem(photo.file?.name ?? "photo")}-cropped.png`, summary: `${sw} × ${sh} · ${formatBytes(blob.size)}` };
    });
  }

  return (
    <div className="stack">
      <FilePicker
        label={photo.file ? photo.file.name : "Choose a photo"}
        accept="image/jpeg,image/png,image/webp,image/*"
        onFiles={(files) => {
          setResult(null);
          setCrop({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
          void photo.onFile(files[0] ?? null);
        }}
      />
      {photo.url ? (
        <div
          className="crop-frame"
          ref={frame}
          onPointerMove={move}
          onPointerUp={() => { drag.current = null; }}
        >
          <img className="preview" alt="Crop this photo" src={photo.url} />
          <div
            className="crop-box"
            style={{ left: `${crop.x * 100}%`, top: `${crop.y * 100}%`, width: `${crop.w * 100}%`, height: `${crop.h * 100}%` }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = { mode: "move", sx: event.clientX, sy: event.clientY, start: crop };
            }}
          >
            <button
              type="button"
              className="crop-handle"
              aria-label="Resize the selection"
              onPointerDown={(event) => {
                event.stopPropagation();
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.current = { mode: "resize", sx: event.clientX, sy: event.clientY, start: crop };
              }}
            />
          </div>
        </div>
      ) : null}
      <div className="segmented">
        <button type="button" onClick={() => applyAspect(1)}>Square</button>
        <button type="button" onClick={() => applyAspect(4 / 5)}>4:5</button>
        <button type="button" onClick={() => applyAspect(16 / 9)}>16:9</button>
        <button type="button" onClick={() => applyAspect(35 / 45)}>Passport</button>
      </div>
      {photo.error || error ? <p className="error" role="alert">{photo.error ?? error}</p> : null}
      <GoButton disabled={!photo.image} onClick={() => void save()}>Crop</GoButton>
      {result ? (
        <div className="result stack" data-testid="result">
          <img className="preview" alt="Cropped photo" src={result.url} />
          <p>{result.summary}</p>
          <DownloadLink href={result.url} filename={result.name}>Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">Drag the box to move it, and the handle to resize. Nothing is uploaded.</p>
    </div>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
