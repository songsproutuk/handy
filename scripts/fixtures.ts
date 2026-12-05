import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import sharp from "sharp";
import piexif from "piexifjs";

const dir = "tests/fixtures";
await mkdir(dir, { recursive: true });

const picture = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff5a7a"/>
      <stop offset="1" stop-color="#5e35b1"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g)"/>
  <circle cx="400" cy="260" r="120" fill="#ffe082"/>
  <rect x="120" y="430" width="560" height="80" rx="20" fill="#ffffff"/>
</svg>`;

const jpeg = await sharp(Buffer.from(picture)).jpeg({ quality: 85 }).toBuffer();
const png = await sharp(Buffer.from(picture)).png().toBuffer();
await writeFile(`${dir}/sample.jpg`, jpeg);
await writeFile(`${dir}/sample.png`, png);

const dataUrl = `data:image/jpeg;base64,${jpeg.toString("base64")}`;
const gpsIfd = piexif.GPSIFD as Record<string, number>;
const imageIfd = piexif.ImageIFD as Record<string, number>;
const zeroth: Record<number, string> = {};
zeroth[imageIfd.Make ?? 271] = "Handy";
zeroth[imageIfd.Model ?? 272] = "Test Camera";
const gps: Record<number, string | number[][]> = {};
gps[gpsIfd.GPSLatitudeRef ?? 1] = "N";
gps[gpsIfd.GPSLatitude ?? 2] = [[51, 1], [30, 1], [0, 1]];
gps[gpsIfd.GPSLongitudeRef ?? 3] = "W";
gps[gpsIfd.GPSLongitude ?? 4] = [[0, 1], [8, 1], [0, 1]];
const dumped = piexif.dump({ "0th": zeroth, GPS: gps, Exif: {} });
const inserted = piexif.insert(dumped, dataUrl);
await writeFile(`${dir}/exif.jpg`, Buffer.from(inserted.split(",")[1] ?? "", "base64"));

await QRCode.toFile(`${dir}/qr.png`, "Handy QR test", { width: 420, margin: 2 });

async function pdf(pages: { title: string }[]) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (const page of pages) {
    const sheet = doc.addPage([300, 420]);
    sheet.drawText(page.title, { x: 40, y: 360, size: 28, font, color: rgb(0.1, 0.1, 0.1) });
    sheet.drawRectangle({ x: 40, y: 80, width: 220, height: 140, color: rgb(0.85, 0.2, 0.35) });
  }
  return Buffer.from(await doc.save());
}

await writeFile(`${dir}/sample.pdf`, await pdf([{ title: "Page 1" }, { title: "Page 2" }, { title: "Page 3" }]));
await writeFile(`${dir}/sample-2.pdf`, await pdf([{ title: "Second file" }]));
console.log("Wrote test fixtures");
