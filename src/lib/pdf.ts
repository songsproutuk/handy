import { degrees, PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { bytesToBlob } from "./download.ts";
import { canvasToBlob, makeCanvas } from "./images.ts";

async function toBlob(doc: PDFDocument): Promise<Blob> {
  return bytesToBlob(await doc.save(), "application/pdf");
}

export async function loadPdf(file: File): Promise<PDFDocument> {
  try {
    return await PDFDocument.load(await file.arrayBuffer());
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/encrypt|password/i.test(message)) {
      throw new Error("This PDF is locked with a password. Handy can’t open locked files.");
    }
    throw new Error("That file doesn’t look like a PDF Handy can read.");
  }
}

export function parsePages(input: string, pageCount: number): number[] {
  const chosen = new Set<number>();
  for (const part of input.split(",")) {
    const piece = part.trim();
    if (!piece) continue;
    const range = /^(\d+)\s*-\s*(\d+)$/.exec(piece);
    if (range) {
      let start = Number(range[1]);
      let end = Number(range[2]);
      if (start > end) [start, end] = [end, start];
      for (let page = start; page <= end; page += 1) addPage(chosen, page, pageCount);
    } else if (/^\d+$/.test(piece)) {
      addPage(chosen, Number(piece), pageCount);
    } else {
      throw new Error(`Couldn’t understand “${piece}”. Use pages like 1, 3-5.`);
    }
  }
  if (chosen.size === 0) throw new Error("Type the pages you want, like 1, 3-5.");
  return [...chosen].sort((a, b) => a - b);
}

function addPage(chosen: Set<number>, page: number, pageCount: number) {
  if (page < 1 || page > pageCount) {
    throw new Error(`Page ${page} isn’t in this PDF. It has ${pageCount} page${pageCount === 1 ? "" : "s"}.`);
  }
  chosen.add(page - 1);
}

export async function mergePdfs(files: File[]): Promise<Blob> {
  if (files.length < 2) throw new Error("Choose at least two PDFs.");
  const out = await PDFDocument.create();
  for (const file of files) {
    const doc = await loadPdf(file);
    const pages = await out.copyPages(doc, doc.getPageIndices());
    pages.forEach((page) => out.addPage(page));
  }
  return toBlob(out);
}

export async function splitPdf(file: File): Promise<{ name: string; blob: Blob }[]> {
  const doc = await loadPdf(file);
  const indexes = doc.getPageIndices();
  if (indexes.length === 0) throw new Error("That PDF has no pages.");
  const parts: { name: string; blob: Blob }[] = [];
  for (const index of indexes) {
    const out = await PDFDocument.create();
    const [page] = await out.copyPages(doc, [index]);
    out.addPage(page);
    parts.push({ name: `page-${index + 1}.pdf`, blob: await toBlob(out) });
  }
  return parts;
}

export async function rotatePdf(file: File, turn: number): Promise<Blob> {
  const doc = await loadPdf(file);
  for (const page of doc.getPages()) {
    page.setRotation(degrees((page.getRotation().angle + turn) % 360));
  }
  return toBlob(doc);
}

export async function extractPages(file: File, spec: string): Promise<Blob> {
  const doc = await loadPdf(file);
  const indexes = parsePages(spec, doc.getPageCount());
  const out = await PDFDocument.create();
  const pages = await out.copyPages(doc, indexes);
  pages.forEach((page) => out.addPage(page));
  return toBlob(out);
}

export async function imagesToPdf(images: HTMLImageElement[]): Promise<Blob> {
  if (images.length === 0) throw new Error("Choose at least one picture.");
  const doc = await PDFDocument.create();
  for (const image of images) {
    const { canvas, ctx } = makeCanvas(image.naturalWidth, image.naturalHeight);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0);
    const jpeg = await canvasToBlob(canvas, "image/jpeg", 0.86);
    const embedded = await doc.embedJpg(new Uint8Array(await jpeg.arrayBuffer()));
    const page = doc.addPage([595.28, 841.89]);
    const margin = 36;
    const maxWidth = page.getWidth() - margin * 2;
    const maxHeight = page.getHeight() - margin * 2;
    const scale = Math.min(maxWidth / embedded.width, maxHeight / embedded.height, 1);
    const width = embedded.width * scale;
    const height = embedded.height * scale;
    page.drawImage(embedded, {
      x: (page.getWidth() - width) / 2,
      y: (page.getHeight() - height) / 2,
      width,
      height,
    });
  }
  return toBlob(doc);
}

export async function numberPages(file: File): Promise<Blob> {
  const doc = await loadPdf(file);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  pages.forEach((page, index) => {
    const text = String(index + 1);
    const size = 12;
    const width = font.widthOfTextAtSize(text, size);
    page.drawText(text, {
      x: (page.getWidth() - width) / 2,
      y: 28,
      size,
      font,
      color: rgb(0.2, 0.2, 0.2),
    });
  });
  return toBlob(doc);
}

export async function watermarkPdf(file: File, text: string): Promise<Blob> {
  const clean = text.trim();
  if (!clean) throw new Error("Type the words you want stamped on the pages.");
  const doc = await loadPdf(file);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  for (const page of doc.getPages()) {
    const size = Math.min(64, page.getWidth() / 8);
    const width = font.widthOfTextAtSize(clean, size);
    page.drawText(clean, {
      x: Math.max(24, (page.getWidth() - width) / 2),
      y: page.getHeight() / 2,
      size,
      font,
      color: rgb(0.75, 0.15, 0.15),
      opacity: 0.28,
      rotate: degrees(28),
    });
  }
  return toBlob(doc);
}
