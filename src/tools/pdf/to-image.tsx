import { useState } from "react";
import { DownloadLink, FilePicker, GoButton, TextField } from "../../components/controls.tsx";
import { canvasToBlob } from "../../lib/images.ts";
import { pdfPageCount, renderPdfPage } from "../../lib/pdf-render.ts";

export default function PdfToImage() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState("1");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ url: string } | null>(null);

  async function choose(next: File) {
    setFile(next);
    setResult(null);
    setError(null);
    try {
      const count = await pdfPageCount(await next.arrayBuffer());
      setPages(count);
    } catch (caught) {
      setFile(null);
      setError(caught instanceof Error ? caught.message : "Could not open that PDF.");
    }
  }

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const canvas = await renderPdfPage(await file.arrayBuffer(), Math.min(pages, Math.max(1, Number(page) || 1)));
      const blob = await canvasToBlob(canvas, "image/png");
      setResult({ url: URL.createObjectURL(blob) });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not draw that page.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={file ? file.name : "Choose a PDF"} accept="application/pdf,.pdf" onFiles={(files) => { const next = files[0]; if (next) void choose(next); }} />
      {file ? <p data-testid="pdf-info">{pages} page{pages === 1 ? "" : "s"}</p> : null}
      <TextField id="page" label="Page number" type="number" inputMode="numeric" min={1} max={pages} value={page} onChange={setPage} />
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={!file || busy} onClick={() => void run()}>{busy ? "Working…" : "Save as a picture"}</GoButton>
      {result ? (
        <div className="result stack" data-testid="result">
          <img className="preview" data-testid="pdf-preview" alt="PDF page" src={result.url} />
          <DownloadLink href={result.url} filename={`page-${page}.png`}>Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">Nothing is uploaded.</p>
    </div>
  );
}
