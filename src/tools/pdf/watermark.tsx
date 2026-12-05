import { useState } from "react";
import { DownloadLink, FilePicker, GoButton, TextField } from "../../components/controls.tsx";
import { watermarkPdf } from "../../lib/pdf.ts";

export default function WatermarkPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("DRAFT");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      setUrl(URL.createObjectURL(await watermarkPdf(file, text)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not watermark that PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={file ? file.name : "Choose a PDF"} accept="application/pdf,.pdf" onFiles={(files) => { setUrl(null); setFile(files[0] ?? null); }} />
      <TextField id="words" label="Words to stamp" value={text} onChange={setText} />
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={!file || busy} onClick={() => void run()}>{busy ? "Working…" : "Add watermark"}</GoButton>
      {url ? <div className="result" data-testid="result"><p>Watermark added.</p><DownloadLink href={url} filename="handy-watermarked.pdf">Download</DownloadLink></div> : null}
      <p className="notice">Nothing is uploaded.</p>
    </div>
  );
}
