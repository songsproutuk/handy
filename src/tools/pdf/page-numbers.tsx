import { useState } from "react";
import { DownloadLink, FilePicker, GoButton } from "../../components/controls.tsx";
import { numberPages } from "../../lib/pdf.ts";

export default function PageNumbers() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      setUrl(URL.createObjectURL(await numberPages(file)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not number those pages.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={file ? file.name : "Choose a PDF"} accept="application/pdf,.pdf" onFiles={(files) => { setUrl(null); setFile(files[0] ?? null); }} />
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={!file || busy} onClick={() => void run()}>{busy ? "Working…" : "Add page numbers"}</GoButton>
      {url ? <div className="result" data-testid="result"><p>Numbers are centred along the bottom.</p><DownloadLink href={url} filename="handy-numbered.pdf">Download</DownloadLink></div> : null}
      <p className="notice">Nothing is uploaded.</p>
    </div>
  );
}
