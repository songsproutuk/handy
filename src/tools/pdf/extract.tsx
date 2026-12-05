import { useState } from "react";
import { DownloadLink, FilePicker, GoButton, TextField } from "../../components/controls.tsx";
import { extractPages } from "../../lib/pdf.ts";

export default function ExtractPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState("1");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const blob = await extractPages(file, pages);
      setUrl(URL.createObjectURL(blob));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not extract those pages.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={file ? file.name : "Choose a PDF"} accept="application/pdf,.pdf" onFiles={(files) => { setUrl(null); setFile(files[0] ?? null); }} />
      <TextField id="pages" label="Pages" value={pages} onChange={setPages} hint="Examples: 1 or 1, 3-4" />
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={!file || busy} onClick={() => void run()}>{busy ? "Working…" : "Extract pages"}</GoButton>
      {url ? <div className="result" data-testid="result"><DownloadLink href={url} filename="handy-pages.pdf">Download</DownloadLink></div> : null}
      <p className="notice">Nothing is uploaded.</p>
    </div>
  );
}
