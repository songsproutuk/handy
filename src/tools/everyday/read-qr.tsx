import { useState } from "react";
import { FilePicker, GoButton } from "../../components/controls.tsx";
import { loadImage, makeCanvas } from "../../lib/images.ts";

export default function ReadQr() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run() {
    if (!file) return;
    setBusy(true);
    setError(null);
    setText("");
    try {
      const { image } = await loadImage(file);
      const edge = Math.max(image.naturalWidth, image.naturalHeight);
      const scale = edge > 1200 ? 1200 / edge : 1;
      const { canvas, ctx } = makeCanvas(image.naturalWidth * scale, image.naturalHeight * scale);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const jsQR = (await import("jsqr")).default;
      const code = jsQR(pixels.data, canvas.width, canvas.height, { inversionAttempts: "attemptBoth" });
      if (!code) setError("No QR code found in that picture. Try a clearer photo, taken straight on.");
      else setText(code.data);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not read that picture.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      <FilePicker label={file ? file.name : "Choose a picture of a QR code"} accept="image/*" onFiles={(files) => setFile(files[0] ?? null)} />
      <GoButton disabled={!file || busy} onClick={() => void run()}>{busy ? "Reading…" : "Read the code"}</GoButton>
      {error ? <p className="error" role="alert">{error}</p> : null}
      {text ? <p className="result" data-testid="result" style={{ overflowWrap: "anywhere" }}>{text}</p> : null}
      <p className="notice">The picture stays on this phone.</p>
    </div>
  );
}
