import { useState } from "react";
import { DownloadLink, GoButton, TextField } from "../../components/controls.tsx";
import { canvasToBlob, makeCanvas } from "../../lib/images.ts";

export default function Gradient() {
  const [from, setFrom] = useState("#D81B60");
  const [to, setTo] = useState("#1565C0");
  const [angle, setAngle] = useState("120");
  const [url, setUrl] = useState<string | null>(null);
  const css = `linear-gradient(${angle}deg, ${from}, ${to})`;

  async function save() {
    const { canvas, ctx } = makeCanvas(1200, 800);
    const radians = (Number(angle) || 0) * Math.PI / 180;
    const x = Math.cos(radians);
    const y = Math.sin(radians);
    const gradient = ctx.createLinearGradient(600 - x * 600, 400 - y * 400, 600 + x * 600, 400 + y * 400);
    gradient.addColorStop(0, from);
    gradient.addColorStop(1, to);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 800);
    const blob = await canvasToBlob(canvas, "image/png");
    setUrl(URL.createObjectURL(blob));
  }

  return (
    <div className="stack">
      <TextField id="from" label="First colour" value={from} onChange={setFrom} />
      <TextField id="to" label="Second colour" value={to} onChange={setTo} />
      <TextField id="angle" label="Angle" type="number" inputMode="numeric" value={angle} onChange={setAngle} />
      <div className="preview" style={{ background: css, minHeight: 160 }} />
      <GoButton onClick={() => void save()}>Save as a picture</GoButton>
      {url ? (
        <div className="result" data-testid="result">
          <DownloadLink href={url} filename="handy-gradient.png">Download</DownloadLink>
        </div>
      ) : null}
    </div>
  );
}
