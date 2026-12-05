export function formatGBP(pounds: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(pounds);
}

export function formatNumber(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return "–";
  const abs = Math.abs(value);
  const maximumFractionDigits = abs >= 100 ? 2 : abs >= 10 ? 3 : digits;
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits }).format(value);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function parseNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/£/g, "").replace(/,/g, "");
  if (!cleaned || cleaned === "-" || cleaned === "." || cleaned === "-.") return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function stem(filename: string): string {
  return filename.replace(/\.[^.]+$/, "") || "handy";
}

export function poundsToPence(pounds: number): number {
  return Math.round(pounds * 100);
}

export function applyPercent(pence: number, percent: number): number {
  return Math.round((pence * percent) / 100);
}
