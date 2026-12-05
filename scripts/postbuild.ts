import { mkdir, readFile, writeFile, cp } from "node:fs/promises";
import path from "node:path";
import { categories, tools } from "../src/data/catalog.ts";
import { site } from "../src/config/site.ts";

const dist = path.resolve("dist");
const shell = await readFile(path.join(dist, "index.html"), "utf8");

const pages: { route: string; title: string; description: string }[] = [
  { route: "/", title: "Handy — free little tools that stay on your phone", description: site.description },
  { route: "/about", title: "About · Handy", description: "Handy is a free phone-first toolkit. Every tool runs on your device. Nothing is uploaded." },
  ...categories.map((category) => ({
    route: `/${category.id}`,
    title: `${category.title} · Handy`,
    description: `${category.description} Free, and nothing is uploaded.`,
  })),
  ...tools.map((tool) => ({
    route: `/${tool.category}/${tool.slug}`,
    title: `${tool.title} · Handy`,
    description: `${tool.description} Works on your device. Nothing is uploaded.`,
  })),
];

for (const page of pages) {
  const html = withMeta(shell, page.title, page.description);
  if (page.route === "/") {
    await writeFile(path.join(dist, "index.html"), html);
    continue;
  }
  const folder = path.join(dist, page.route);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "index.html"), html);
}

await cp(path.join(dist, "index.html"), path.join(dist, "404.html"));

function withMeta(html: string, title: string, description: string) {
  const safeTitle = escapeText(title);
  const safeDescription = escapeAttr(description);
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/name="description" content="[^"]*"/, `name="description" content="${safeDescription}"`)
    .replace(/property="og:title" content="[^"]*"/, `property="og:title" content="${safeTitle}"`)
    .replace(/property="og:description" content="[^"]*"/, `property="og:description" content="${safeDescription}"`);
}

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function escapeAttr(value: string) {
  return escapeText(value).replace(/"/g, "&quot;");
}
