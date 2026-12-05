import { useState } from "react";
import { DownloadLink, GoButton, TextField } from "../../components/controls.tsx";

export default function QrCode() {
  const [text, setText] = useState("https://");
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    if (!text.trim()) {
      setError("Type a link or a short note.");
      return;
    }
    setError(null);
    const QRCode = await import("qrcode");
    const data = await QRCode.toDataURL(text.trim(), { margin: 1, width: 512, errorCorrectionLevel: "M" });
    setUrl(data);
  }

  return (
    <div className="stack">
      <TextField id="qr" label="Link or text" value={text} onChange={setText} />
      <GoButton onClick={() => void run()}>Make QR code</GoButton>
      {error ? <p className="error" role="alert">{error}</p> : null}
      {url ? (
        <div className="result stack" data-testid="result">
          <img className="preview" alt="QR code" src={url} />
          <DownloadLink href={url} filename="handy-qr.png">Download</DownloadLink>
        </div>
      ) : null}
    </div>
  );
}
