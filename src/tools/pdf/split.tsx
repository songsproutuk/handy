import { useState } from "react";
import { zipSync } from "fflate";
import { DownloadLink, FilePicker, GoButton } from "../../components/controls.tsx";
import { bytesToBlob } from "../../lib/download.ts";
import { formatBytes } from "../../lib/format.ts";
import { splitPdf } from "../../lib/pdf.ts";

export default function SplitPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ url: string; summary: string } | null>(null);

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const parts = await splitPdf(file);
      const entries: Record<string, Uint8Array> = {};
      for (const part of parts) entries[part.name] = new Uint8Array(await part.blob.arrayBuffer());
      const zipped = zipSync(entries);
      const blob = bytesToBlob(zipped, "application/zip");
      setResult({ url: URL.createObjectURL(blob), summary: `${parts.length} pages · ${formatBytes(blob.size)}` });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not split that PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={file ? file.name : "Choose a PDF"} accept="application/pdf,.pdf" onFiles={(files) => { setResult(null); setFile(files[0] ?? null); }} />
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={!file || busy} onClick={() => void run()}>{busy ? "Working…" : "Split into pages"}</GoButton>
      {result ? (
        <div className="result stack" data-testid="result">
          <p>{result.summary}</p>
          <DownloadLink href={result.url} filename="handy-pages.zip">Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">You get a zip with one PDF per page. Nothing is uploaded.</p>
    </div>
  );
}
