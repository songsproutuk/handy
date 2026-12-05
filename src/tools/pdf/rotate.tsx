import { useState } from "react";
import { DownloadLink, FilePicker, GoButton, SelectField } from "../../components/controls.tsx";
import { rotatePdf } from "../../lib/pdf.ts";

export default function RotatePdf() {
  const [file, setFile] = useState<File | null>(null);
  const [turn, setTurn] = useState("90");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const blob = await rotatePdf(file, Number(turn));
      setUrl(URL.createObjectURL(blob));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not rotate that PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={file ? file.name : "Choose a PDF"} accept="application/pdf,.pdf" onFiles={(files) => { setUrl(null); setFile(files[0] ?? null); }} />
      <SelectField id="turn" label="Turn every page" value={turn} onChange={setTurn} options={[{ value: "90", label: "Right (90°)" }, { value: "180", label: "Upside down (180°)" }, { value: "270", label: "Left (270°)" }]} />
      {error ? <p className="error" role="alert">{error}</p> : null}
      <GoButton disabled={!file || busy} onClick={() => void run()}>{busy ? "Working…" : "Save PDF"}</GoButton>
      {url ? (
        <div className="result" data-testid="result">
          <DownloadLink href={url} filename="handy-rotated.pdf">Download</DownloadLink>
        </div>
      ) : null}
      <p className="notice">Nothing is uploaded.</p>
    </div>
  );
}
