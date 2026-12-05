import { expect, test, type Page } from "@playwright/test";
import path from "node:path";
import { tools } from "../src/data/catalog.ts";

const fixture = (name: string) => path.join(process.cwd(), "tests/fixtures", name);
const jpg = fixture("sample.jpg");
const png = fixture("sample.png");
const exif = fixture("exif.jpg");
const pdf = fixture("sample.pdf");
const pdf2 = fixture("sample-2.pdf");
const qr = fixture("qr.png");

async function noOverflow(page: Page) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(extra).toBeLessThanOrEqual(1);
}

async function upload(page: Page, file: string | string[]) {
  await page.getByTestId("file").setInputFiles(file);
}

async function save(page: Page, filename: RegExp) {
  const link = page.getByRole("link", { name: "Download" });
  await expect(link).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
  expect(download.suggestedFilename()).toMatch(filename);
  expect(await download.path()).toBeTruthy();
}

test("home, search and a category", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Little tools");
  await expect(page.getByRole("link", { name: /Photos and images/ })).toBeVisible();
  await page.getByRole("searchbox").fill("vat");
  await expect(page.getByRole("link", { name: "VAT calculator" })).toBeVisible();
  await noOverflow(page);
  await page.goto("/photos");
  await expect(page.getByRole("heading", { level: 1, name: "Photos and images" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Compress a photo/ })).toBeVisible();
  await noOverflow(page);
  await page.goto("/made-up");
  await expect(page.getByRole("heading", { name: /isn’t here/ })).toBeVisible();
});

test("recent tools are remembered", async ({ page }) => {
  await page.goto("/money/vat");
  await expect(page.getByRole("heading", { name: "VAT calculator" })).toBeVisible();
  await page.waitForFunction(() => (localStorage.getItem("handy.recent") ?? "").includes("money/vat"));
  await page.goto("/");
  await expect(page.getByTestId("recent")).toContainText("VAT calculator");
});

for (const tool of tools) {
  test(tool.title, async ({ page }) => {
    if (tool.slug === "timer" || tool.slug === "stopwatch") await page.clock.install();
    await page.goto(`/${tool.category}/${tool.slug}`);
    await expect(page.getByRole("heading", { level: 1, name: tool.title })).toBeVisible();
    await expect(page).toHaveTitle(`${tool.title} · Handy`);
    await run(page, `${tool.category}/${tool.slug}`);
    await noOverflow(page);
  });
}

async function run(page: Page, id: string) {
  switch (id) {
    case "photos/compress":
      await upload(page, jpg);
      await page.getByRole("button", { name: "Compress" }).click();
      await expect(page.getByTestId("result")).toContainText(/KB|MB|B/);
      await save(page, /\.jpg$/);
      return;
    case "photos/resize":
      await upload(page, jpg);
      await expect(page.getByText("800 × 600")).toBeVisible();
      await page.getByLabel("Width in pixels").fill("200");
      await page.getByRole("button", { name: "Resize" }).click();
      await expect(page.getByTestId("result")).toContainText("200 × 150");
      await save(page, /\.png$/);
      return;
    case "photos/crop":
      await upload(page, jpg);
      await expect(page.getByRole("img", { name: "Crop this photo" })).toBeVisible();
      await page.getByRole("button", { name: "Crop", exact: true }).click();
      await expect(page.getByTestId("result")).toContainText("640 × 480");
      await save(page, /\.png$/);
      return;
    case "photos/convert":
      await upload(page, jpg);
      await page.getByRole("button", { name: "Convert" }).click();
      await expect(page.getByTestId("result")).toContainText("PNG");
      await save(page, /\.png$/);
      return;
    case "photos/rotate":
      await upload(page, jpg);
      await page.getByRole("button", { name: "Turn right" }).click();
      await page.getByRole("button", { name: "Save picture" }).click();
      await expect(page.getByTestId("result")).toContainText("600 × 800");
      await save(page, /\.png$/);
      return;
    case "photos/border":
      await upload(page, png);
      await page.getByRole("button", { name: "Add border" }).click();
      await expect(page.getByTestId("result")).toBeVisible();
      await save(page, /\.png$/);
      return;
    case "photos/corners":
      await upload(page, png);
      await page.getByRole("button", { name: "Round the corners" }).click();
      await expect(page.getByTestId("result")).toContainText("PNG");
      await save(page, /\.png$/);
      return;
    case "photos/black-and-white":
      await upload(page, jpg);
      await page.getByRole("button", { name: "Make black and white" }).click();
      await expect(page.getByTestId("result")).toBeVisible();
      await save(page, /\.jpg$/);
      return;
    case "photos/strip-data":
      await upload(page, exif);
      await expect(page.getByTestId("exif")).toContainText(/Location/i);
      await page.getByRole("button", { name: "Save a clean copy" }).click();
      await expect(page.getByTestId("result")).toContainText(/Clean copy/);
      await save(page, /\.jpg$/);
      return;
    case "photos/caption":
      await upload(page, jpg);
      await page.getByLabel("Caption").fill("Hello");
      await page.getByRole("button", { name: "Add caption" }).click();
      await expect(page.getByTestId("result")).toContainText("Caption added");
      await save(page, /\.png$/);
      return;
    case "pdf/merge":
      await upload(page, [pdf, pdf2]);
      await page.getByRole("button", { name: "Merge" }).click();
      await expect(page.getByTestId("result")).toContainText("Joined 2");
      await save(page, /\.pdf$/);
      return;
    case "pdf/split":
      await upload(page, pdf);
      await page.getByRole("button", { name: "Split into pages" }).click();
      await expect(page.getByTestId("result")).toContainText("3 pages");
      await save(page, /\.zip$/);
      return;
    case "pdf/rotate":
      await upload(page, pdf);
      await page.getByRole("button", { name: "Save PDF" }).click();
      await save(page, /rotated\.pdf$/);
      return;
    case "pdf/extract":
      await upload(page, pdf);
      await page.getByLabel("Pages").fill("1");
      await page.getByRole("button", { name: "Extract pages" }).click();
      await save(page, /\.pdf$/);
      return;
    case "pdf/images-to-pdf":
      await upload(page, [jpg, png]);
      await page.getByRole("button", { name: "Create PDF" }).click();
      await expect(page.getByTestId("result")).toContainText("A4");
      await save(page, /\.pdf$/);
      return;
    case "pdf/to-image":
      await upload(page, pdf);
      await expect(page.getByTestId("pdf-info")).toContainText("3 pages");
      await page.getByRole("button", { name: "Save as a picture" }).click();
      await expect(page.getByTestId("pdf-preview")).toBeVisible();
      const width = await page.getByTestId("pdf-preview").evaluate((image: HTMLImageElement) => image.naturalWidth);
      expect(width).toBeGreaterThan(50);
      await save(page, /\.png$/);
      return;
    case "pdf/page-numbers":
      await upload(page, pdf);
      await page.getByRole("button", { name: "Add page numbers" }).click();
      await expect(page.getByTestId("result")).toContainText("bottom");
      await save(page, /\.pdf$/);
      return;
    case "pdf/watermark":
      await upload(page, pdf);
      await page.getByRole("button", { name: "Add watermark" }).click();
      await expect(page.getByTestId("result")).toContainText("Watermark added");
      await save(page, /\.pdf$/);
      return;
    case "text/word-count":
      await page.getByLabel("Your text").fill("one two three");
      await expect(page.getByTestId("words")).toHaveText("3");
      return;
    case "text/change-case":
      await page.getByLabel("Your text").fill("Hello Friend");
      await page.getByRole("button", { name: "UPPER CASE" }).click();
      await expect(page.getByLabel("Your text")).toHaveValue("HELLO FRIEND");
      return;
    case "text/find-replace":
      await page.getByLabel("Your text").fill("cat cat");
      await page.getByLabel("Find").fill("cat");
      await page.getByLabel("Replace with").fill("dog");
      await page.getByRole("button", { name: "Replace all" }).click();
      await expect(page.getByLabel("Your text")).toHaveValue("dog dog");
      return;
    case "text/tidy":
      await page.getByLabel("Your text").fill("hello   there");
      await page.getByRole("button", { name: "Remove extra spaces" }).click();
      await expect(page.getByLabel("Your text")).toHaveValue("hello there");
      return;
    case "text/sort-lines":
      await page.getByLabel("Your list").fill("banana\napple");
      await page.getByRole("button", { name: "A to Z" }).click();
      await expect(page.getByLabel("Your list")).toHaveValue("apple\nbanana");
      return;
    case "text/reading-time":
      await page.getByLabel("Your text").fill("A short note.");
      await expect(page.getByTestId("result")).toContainText("Under a minute");
      return;
    case "text/read-aloud":
      await page.getByLabel("Your text").fill("Hello from Handy");
      await page.getByRole("button", { name: "Read aloud" }).click();
      await expect(page.getByTestId("result")).toContainText(/Reading aloud|could not|cannot/i);
      return;
    case "text/remove-duplicates":
      await page.getByLabel("Your list").fill("a\nb\na");
      await page.getByRole("button", { name: "Remove duplicates" }).click();
      await expect(page.getByLabel("Your list")).toHaveValue("a\nb");
      return;
    case "money/vat":
      await page.getByLabel("Amount (£)").fill("100");
      await expect(page.getByTestId("result")).toContainText("£120.00");
      await expect(page.getByTestId("result")).toContainText("£20.00");
      return;
    case "money/take-home":
      await page.getByLabel("Yearly pay before tax (£)").fill("35000");
      await expect(page.getByText("Tax year 2026/27")).toBeVisible();
      await expect(page.getByTestId("result")).toContainText("£4,486.00");
      await expect(page.getByTestId("result")).toContainText("£28,719.60");
      return;
    case "money/percentage":
      await expect(page.getByTestId("result")).toContainText("16");
      return;
    case "money/split-bill":
      await expect(page.getByTestId("result")).toContainText("£30.00");
      return;
    case "money/discount":
      await expect(page.getByTestId("result")).toContainText("£40.00");
      return;
    case "money/unit-price":
      await expect(page.getByTestId("result")).toContainText("B is cheaper");
      return;
    case "money/loan":
      await expect(page.getByTestId("result")).toContainText("£");
      return;
    case "money/savings":
      await expect(page.getByTestId("result")).toContainText("£");
      return;
    case "money/wage":
      await expect(page.getByTestId("result")).toContainText("£29,250.00");
      return;
    case "convert/length":
      await expect(page.getByTestId("result")).toContainText("100");
      await expect(page.getByTestId("result")).toContainText("centimetres");
      return;
    case "convert/weight":
      await expect(page.getByTestId("result")).toContainText("grams");
      await expect(page.getByTestId("result")).toContainText("st");
      return;
    case "convert/temperature":
      await page.getByLabel("Amount").fill("100");
      await expect(page.getByTestId("result")).toContainText("212");
      await expect(page.getByTestId("result")).toContainText("fahrenheit");
      return;
    case "convert/volume":
      await expect(page.getByTestId("result")).toContainText("1,000");
      await expect(page.getByTestId("result")).toContainText("millilitres");
      return;
    case "convert/speed":
      await expect(page.getByTestId("result")).toContainText("metres per second");
      return;
    case "convert/fuel":
      await expect(page.getByTestId("result")).toContainText("litres per 100 km");
      await expect(page.getByTestId("result")).toContainText("7.06");
      return;
    case "convert/oven":
      await expect(page.getByTestId("result")).toContainText("180°C");
      await expect(page.getByTestId("result")).toContainText("160°C");
      return;
    case "convert/shoe-size":
      await expect(page.getByTestId("result")).toContainText("EU 42");
      return;
    case "everyday/qr-code":
      await page.getByLabel("Link or text").fill("https://example.com/handy");
      await page.getByRole("button", { name: "Make QR code" }).click();
      await expect(page.getByRole("img", { name: "QR code" })).toBeVisible();
      await save(page, /\.png$/);
      return;
    case "everyday/read-qr":
      await upload(page, qr);
      await page.getByRole("button", { name: "Read the code" }).click();
      await expect(page.getByTestId("result")).toHaveText("Handy QR test");
      return;
    case "everyday/password":
      await page.getByRole("button", { name: "Generate" }).click();
      await expect(page.getByTestId("result")).toBeVisible();
      const password = await page.getByTestId("result").locator("strong").innerText();
      expect(password).toHaveLength(16);
      expect(password).not.toMatch(/[0OIl1]/);
      return;
    case "everyday/timer":
      await page.getByRole("button", { name: "Start" }).click();
      await page.clock.fastForward(5000);
      await expect(page.getByTestId("result")).toContainText(/time.?s up/i);
      return;
    case "everyday/stopwatch":
      await page.getByRole("button", { name: "Start" }).click();
      await page.clock.fastForward(3500);
      await expect(page.getByTestId("display")).toContainText("00:03");
      await page.getByRole("button", { name: "Lap" }).click();
      await expect(page.getByTestId("result")).toContainText("Lap 1");
      return;
    case "everyday/random-picker":
      await page.getByRole("button", { name: "Pick one" }).click();
      await expect(page.getByTestId("result")).toContainText(/Alex|Sam|Jordan/);
      return;
    case "everyday/dice":
      await page.getByRole("button", { name: "Roll" }).click();
      await expect(page.getByTestId("result")).toContainText(/\d/);
      await page.getByRole("button", { name: "Flip a coin" }).click();
      await expect(page.getByTestId("coin")).toContainText(/Heads|Tails/);
      return;
    case "everyday/date-calculator":
      await expect(page.getByTestId("result")).toContainText("11/01/2026");
      return;
    case "everyday/age": {
      await page.getByLabel("Date of birth").fill("1990-06-15");
      const years = await page.evaluate(() => {
        const dob = new Date(1990, 5, 15);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const month = today.getMonth() - dob.getMonth();
        if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) age -= 1;
        return age;
      });
      await expect(page.getByTestId("result")).toContainText(`${years} years`);
      return;
    }
    case "everyday/countdown": {
      const target = new Date();
      target.setDate(target.getDate() + 12);
      const iso = `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, "0")}-${String(target.getDate()).padStart(2, "0")}`;
      await page.getByLabel("Countdown date").fill(iso);
      await expect(page.getByTestId("result")).toContainText("12 day");
      return;
    }
    case "everyday/bmi":
      await expect(page.getByTestId("result")).toContainText("24.2");
      await expect(page.getByTestId("result")).toContainText("healthy range");
      return;
    case "design/colour-picker":
      await expect(page.getByTestId("result")).toContainText("51, 102, 204");
      return;
    case "design/contrast":
      await page.getByLabel("Text colour").fill("#000000");
      await page.getByLabel("Background colour").fill("#FFFFFF");
      await expect(page.getByTestId("result")).toContainText("21");
      await expect(page.getByTestId("result")).toContainText("Passes");
      return;
    case "design/gradient":
      await page.getByRole("button", { name: "Save as a picture" }).click();
      await save(page, /gradient\.png$/);
      return;
    case "design/photo-colours":
      await upload(page, jpg);
      await expect(page.getByTestId("result").locator(".swatch").first()).toBeVisible();
      return;
    case "design/aspect-ratio":
      await expect(page.getByTestId("result")).toContainText("16 : 9");
      return;
    case "social/character-counter":
      await page.getByLabel("Your post").fill("hello");
      await expect(page.getByTestId("limit-x")).toContainText("275 left");
      return;
    case "social/fit-photo":
      await upload(page, jpg);
      await page.getByRole("button", { name: "Fit the photo" }).click();
      await expect(page.getByTestId("result")).toContainText("1080 × 1350");
      await save(page, /\.jpg$/);
      return;
    case "social/thread-split":
      await page.getByLabel("Your post").fill(`${"hello world ".repeat(40)}end`);
      expect(await page.getByTestId("part").count()).toBeGreaterThan(1);
      return;
    default:
      throw new Error(`No smoke test for ${id}`);
  }
}
