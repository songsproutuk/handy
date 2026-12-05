import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const mark = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#FFF8F3"/>
  <circle cx="22" cy="22" r="8" fill="#D81B60"/>
  <circle cx="42" cy="22" r="8" fill="#1565C0"/>
  <circle cx="22" cy="42" r="8" fill="#0E7C4A"/>
  <circle cx="42" cy="42" r="8" fill="#E6A100"/>
</svg>`;

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FFF8F3"/>
  <circle cx="180" cy="210" r="36" fill="#D81B60"/>
  <circle cx="270" cy="210" r="36" fill="#1565C0"/>
  <circle cx="180" cy="300" r="36" fill="#0E7C4A"/>
  <circle cx="270" cy="300" r="36" fill="#E6A100"/>
  <text x="340" y="290" fill="#241C18" font-family="DejaVu Sans, sans-serif" font-size="120" font-weight="700">Handy</text>
  <text x="340" y="370" fill="#5C514C" font-family="DejaVu Sans, sans-serif" font-size="36">Little tools for everyday jobs. Nothing is uploaded.</text>
</svg>`;

await mkdir("public", { recursive: true });
await sharp(Buffer.from(mark)).resize(192, 192).png().toFile("public/icon-192.png");
await sharp(Buffer.from(mark)).resize(512, 512).png().toFile("public/icon-512.png");
await sharp(Buffer.from(mark)).resize(180, 180).png().toFile("public/apple-touch-icon.png");

const maskable = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#D81B60"/>
  <g transform="translate(96 96) scale(5)">
    <rect width="64" height="64" rx="16" fill="#FFF8F3"/>
    <circle cx="22" cy="22" r="8" fill="#D81B60"/>
    <circle cx="42" cy="22" r="8" fill="#1565C0"/>
    <circle cx="22" cy="42" r="8" fill="#0E7C4A"/>
    <circle cx="42" cy="42" r="8" fill="#E6A100"/>
  </g>
</svg>`;
await sharp(Buffer.from(maskable)).resize(512, 512).png().toFile("public/icon-maskable.png");
await sharp(Buffer.from(og)).png().toFile("public/og.png");
console.log("Wrote icons and og image");
