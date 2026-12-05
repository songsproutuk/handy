import { useEffect, useRef, useState, type ReactNode } from "react";
import { DownloadLink, FilePicker, GoButton } from "./controls.tsx";
import { MAX_FILE_BYTES, loadImage } from "../lib/images.ts";
import { formatBytes } from "../lib/format.ts";

export type MadeImage = { blob: Blob; filename: string; summary: string };

export function PhotoAction({
  action,
  children,
  disabled = false,
  onImage,
  run,
}: {
  action: string;
  children?: ReactNode;
  disabled?: boolean;
  onImage?: (image: HTMLImageElement | null) => void;
  run: (image: HTMLImageElement, file: File) => Promise<MadeImage>;
}) {
  const photo = usePhoto();
  const onImageRef = useRef(onImage);
  useEffect(() => {
    onImageRef.current = onImage;
  });
  useEffect(() => {
    onImageRef.current?.(photo.image);
  }, [photo.image]);
  const [result, setResult] = useState<{ url: string; filename: string; summary: string } | null>(null);
  const resultUrl = useRef<string | null>(null);

  useEffect(() => () => {
    if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
  }, []);

  async function go() {
    if (!photo.image || !photo.file) return;
    photo.setBusy(true);
    photo.setError(null);
    try {
      const made = await run(photo.image, photo.file);
      const url = URL.createObjectURL(made.blob);
      if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
      resultUrl.current = url;
      setResult({ url, filename: made.filename, summary: made.summary });
    } catch (error) {
      photo.setError(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      photo.setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker
        label={photo.file ? photo.file.name : "Choose a photo"}
        accept="image/jpeg,image/png,image/webp,image/*"
        onFiles={(files) => {
          setResult(null);
          void photo.onFile(files[0] ?? null);
        }}
      />
      {photo.url ? <img className="preview" alt="Your photo" src={photo.url} /> : null}
      {photo.file ? <p className="muted">{photo.image ? `${photo.image.naturalWidth} × ${photo.image.naturalHeight} · ` : ""}{formatBytes(photo.file.size)}</p> : null}
      {children}
      {photo.error ? <p className="error" role="alert">{photo.error}</p> : null}
      <GoButton disabled={!photo.image || photo.busy || disabled} onClick={() => void go()}>{photo.busy ? "Working…" : action}</GoButton>
      {result ? (
        <div className="result stack" data-testid="result">
          <img className="preview" alt="The finished picture" src={result.url} />
          <p>{result.summary}</p>
          <DownloadLink href={result.url} filename={result.filename}>Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">Works on this phone. Your photo is not uploaded.</p>
    </div>
  );
}

export function usePhoto() {
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const urlRef = useRef<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  function replaceUrl(next: string | null) {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = next;
    setUrl(next);
  }

  async function onFile(next: File | null) {
    setError(null);
    setImage(null);
    setFile(next);
    if (!next) {
      replaceUrl(null);
      return;
    }
    if (next.size > MAX_FILE_BYTES) {
      setFile(null);
      replaceUrl(null);
      setError("That file is over 40 MB. Try a smaller photo so your phone can cope.");
      return;
    }
    try {
      const loaded = await loadImage(next);
      setImage(loaded.image);
      replaceUrl(loaded.url);
    } catch (caught) {
      setFile(null);
      replaceUrl(null);
      setError(caught instanceof Error ? caught.message : "Could not open that picture.");
    }
  }

  return { file, image, url, error, setError, busy, setBusy, onFile };
}
