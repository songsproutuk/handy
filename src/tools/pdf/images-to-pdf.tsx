import { useState } from "react";
import { DownloadLink, FilePicker, GoButton } from "../../components/controls.tsx";
import { loadImage } from "../../lib/images.ts";
import { imagesToPdf } from "../../lib/pdf.ts";

export default function ImagesToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    setError(null);
    try {
      const images = [];
      for (const file of files) images.push((await loadImage(file)).image);
      const blob = await imagesToPdf(images);
      setUrl(URL.createObjectURL(blob));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not make that PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={files.length ? `${files.length} picture${files.length === 1 ? "" : "s"} chosen` : "Choose photos"} accept="image/jpeg,image/png,image/webp,image/*" multiple onFiles={(picked) => { setUrl(null); setFiles(picked); }} />
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={files.length === 0 || busy} onClick={() => void run()}>{busy ? "Working…" : "Create PDF"}</GoButton>
      {url ? <div className="result" data-testid="result"><p>Each picture is fitted on an A4 page.</p><DownloadLink href={url} filename="handy-photos.pdf">Download</DownloadLink></div> : null}
      <p className="notice">Nothing is uploaded.</p>
    </div>
  );
}
