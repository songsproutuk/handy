# Handy

62 free, private everyday tools that run in your browser, in 8 categories.

**Live:** [handy.stashxyz.workers.dev](https://handy.stashxyz.workers.dev)

Made by [Sprout Studio](https://github.com/songsproutuk). Built with Grok Bot and Grok Build.

<p>
  <img src="docs/home-phone.png" alt="Handy home page on a phone" width="180">
  <img src="docs/category-phone.png" alt="Photos and images category on a phone" width="180">
  <img src="docs/tool-compress-phone.png" alt="Compress a photo on a phone" width="180">
  <img src="docs/tool-vat-phone.png" alt="VAT calculator on a phone" width="180">
  <img src="docs/tool-qr-phone.png" alt="QR code tool on a phone" width="180">
  <img src="docs/tool-merge-phone.png" alt="Merge PDFs on a phone" width="180">
</p>

Photos, PDFs, writing, pounds, conversions, and the small jobs that come up in a day. Handy is phone-first, in British English, with dates as day/month/year and money in pounds.

## Privacy

Everything runs on the device. Files are not uploaded. There is no account and no tracking. Heavy libraries load only when you open a tool that needs them.

## The tools

**Photos and images.** Compress a photo, resize a photo (including a UK passport size), crop a photo, convert a photo, rotate or flip, add a border, round the corners, black and white, remove photo data, add a caption.

**PDF.** Merge PDFs, split a PDF, rotate PDF pages, extract pages, photos to PDF, PDF page to image, number the pages, watermark a PDF.

**Text and writing.** Word count, change case, find and replace, tidy up text, sort a list, reading time, read aloud, remove duplicate lines.

**Money and maths.** VAT calculator, take-home pay, percentages, split the bill, discount, unit price, loan repayment, savings growth, hourly and yearly pay.

**Converters.** Length, weight (including stone), temperature, volume (UK pints, spoons and cups), speed, fuel economy, oven and gas mark, shoe sizes.

**Everyday utilities.** QR code, read a QR code, password generator, timer, stopwatch, pick at random, dice and a coin, date calculator, age calculator, countdown, BMI calculator.

**Design and colour.** Colour picker, contrast checker, gradient, colours in a photo, aspect ratio.

**Social media.** Character counter, fit a photo to a post, split a long post.

## Tech

Vite, React, TypeScript and Tailwind. Image tools use the browser canvas. PDFs use pdf-lib and PDF.js. QR codes use `qrcode` and jsQR. Photo details are read with exifr, then dropped by redrawing the picture. Fredoka and Nunito are the on-screen fonts.

Take-home pay and VAT use the 2026/27 figures in `src/config/uk-tax-2026-27.ts`. The tip jar and sponsor slot stay hidden until you turn them on in `src/config/site.ts`.

## Run it locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4187

```bash
npm run build
npm test
```

`npm run build` writes a static site to `dist/`. Serve it with a host that returns `index.html` for unknown paths. `npm test` runs the unit checks, then opens every tool in headless Chrome at phone size and at desktop size.

## Licences

Handy's own code is under the [MIT licence](LICENSE).

Fredoka and Nunito are under the SIL Open Font License. pdf-lib, the `qrcode` package, exifr, fflate and React are MIT. PDF.js and jsQR are Apache-2.0. Those notices stay with the packages in `node_modules` and are not replaced by the MIT licence above.
