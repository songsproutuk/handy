import { useState } from "react";
import { FilePicker, GoButton, DownloadLink } from "../../components/controls.tsx";
import { formatBytes } from "../../lib/format.ts";
import { mergePdfs } from "../../lib/pdf.ts";

export default function MergePdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ url: string; summary: string } | null>(null);

  function move(index: number, direction: -1 | 1) {
    const next = [...files];
    const target = index + direction;
    const current = next[index];
    const other = next[target];
    if (!current || !other || target < 0 || target >= next.length) return;
    next[index] = other;
    next[target] = current;
    setFiles(next);
  }

  async function run() {
    setBusy(true);
    setError(null);
    try {
      const blob = await mergePdfs(files);
      const url = URL.createObjectURL(blob);
      setResult({ url, summary: `Joined ${files.length} PDFs · ${formatBytes(blob.size)}` });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not join those PDFs.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label="Add PDFs" accept="application/pdf,.pdf" multiple onFiles={(picked) => { setResult(null); setFiles((current) => [...current, ...picked].slice(0, 20)); }} />
      <div className="file-list">
        {files.map((file, index) => (
          <div className="file-row" key={`${file.name}-${index}`}>
            <span>{index + 1}. {file.name}</span>
            <button type="button" className="icon-btn" aria-label={`Move ${file.name} up`} onClick={() => move(index, -1)}>↑</button>
            <button type="button" className="icon-btn" aria-label={`Move ${file.name} down`} onClick={() => move(index, 1)}>↓</button>
            <button type="button" className="icon-btn" aria-label={`Remove ${file.name}`} onClick={() => setFiles(files.filter((_, item) => item !== index))}>×</button>
          </div>
        ))}
      </div>
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={files.length < 2 || busy} onClick={() => void run()}>{busy ? "Working…" : "Merge"}</GoButton>
      {result ? (
        <div className="result stack" data-testid="result">
          <p>{result.summary}</p>
          <DownloadLink href={result.url} filename="handy-merged.pdf">Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">The PDFs stay on this phone. Nothing is uploaded.</p>
    </div>
  );
}
