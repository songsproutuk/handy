import { Link } from "react-router-dom";
import { Shell } from "../components/layout.tsx";
import { usePageMeta } from "../components/seo.tsx";
import { tools } from "../data/catalog.ts";

export function AboutPage() {
  usePageMeta("About · Handy", "Handy is a free phone-first toolkit. Every tool runs on your device. Nothing is uploaded.");
  return (
    <Shell>
      <Link className="back-link" to="/">← All tools</Link>
      <div className="page-intro">
        <h1>About Handy</h1>
        <p>A small set of {tools.length} tools for everyday jobs, made to be easy on a phone.</p>
      </div>
      <div className="stack">
        <p>Choose a photo or a PDF and it stays on this device. Handy does not upload files, ask you to sign in, or use tracking.</p>
        <p>Money tools use pounds. Dates are shown as day/month/year. Converters start with metric units, and keep the UK ones people still use, such as stone, pints and gas mark.</p>
        <p>Take-home pay is an estimate for the 2026/27 tax year. It is not advice, and a real payslip can differ.</p>
        <p>Heavy helpers, such as the PDF library, are only loaded when you open a tool that needs them. They are open source: pdf-lib, PDF.js, exifr, qrcode and jsQR.</p>
      </div>
    </Shell>
  );
}
