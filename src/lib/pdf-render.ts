import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import rendererUrl from "pdfjs-dist/build/pdf.renderer.min.mjs?url";
import { makeCanvas } from "./images.ts";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
pdfjs.GlobalWorkerOptions.rendererSrc = rendererUrl;

export async function renderPdfPage(data: ArrayBuffer, pageNumber: number): Promise<HTMLCanvasElement> {
  const task = pdfjs.getDocument({ data });
  try {
    const doc = await task.promise;
    const page = await doc.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1.5 });
    const { canvas } = makeCanvas(viewport.width, viewport.height);
    await page.render({ canvas, viewport }).promise;
    return canvas;
  } finally {
    await task.destroy();
  }
}

export async function pdfPageCount(data: ArrayBuffer): Promise<number> {
  const task = pdfjs.getDocument({ data: data.slice(0) });
  try {
    const doc = await task.promise;
    return doc.numPages;
  } finally {
    await task.destroy();
  }
}
