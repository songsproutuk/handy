export function changeCase(value: string, mode: "lower" | "upper" | "sentence" | "title" | "toggle"): string {
  if (mode === "lower") return value.toLocaleLowerCase("en-GB");
  if (mode === "upper") return value.toLocaleUpperCase("en-GB");
  if (mode === "sentence") {
    const lower = value.toLocaleLowerCase("en-GB");
    return lower.replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, (match) => match.toLocaleUpperCase("en-GB"));
  }
  if (mode === "title") {
    return value.toLocaleLowerCase("en-GB").replace(/\p{L}+/gu, (word) => word.charAt(0).toLocaleUpperCase("en-GB") + word.slice(1));
  }
  return [...value].map((char, index) => (index % 2 === 0 ? char.toLocaleUpperCase("en-GB") : char.toLocaleLowerCase("en-GB"))).join("");
}

export function tidySpaces(value: string): string {
  return value.replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ").trim();
}

export function tidyBlankLines(value: string): string {
  return value.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function joinLines(value: string): string {
  return value.replace(/\s*\n+\s*/g, " ").replace(/[ \t]{2,}/g, " ").trim();
}

export function sortLines(value: string, mode: "az" | "za" | "short" | "long" | "shuffle"): string {
  const lines = value.split(/\r?\n/);
  const sorted = mode === "shuffle"
    ? shuffle(lines)
    : [...lines].sort((a, b) => {
        if (mode === "short" || mode === "long") return mode === "short" ? a.length - b.length : b.length - a.length;
        const order = a.localeCompare(b, "en-GB", { sensitivity: "base", numeric: true });
        return mode === "za" ? -order : order;
      });
  return sorted.join("\n");
}

export function removeDuplicateLines(value: string, ignoreCase: boolean): string {
  const seen = new Set<string>();
  const kept: string[] = [];
  for (const line of value.split(/\r?\n/)) {
    const key = ignoreCase ? line.toLocaleLowerCase("en-GB") : line;
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(line);
  }
  return kept.join("\n");
}

export function countText(value: string) {
  const trimmed = value.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = value.length;
  const charactersNoSpaces = value.replace(/\s/g, "").length;
  const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((part) => part.trim()).length : 0;
  return { words, characters, charactersNoSpaces, sentences, paragraphs };
}

export function readingMinutes(words: number, wordsPerMinute: number): string {
  if (words === 0) return "Nothing to read yet";
  const minutes = words / wordsPerMinute;
  if (minutes < 1) return "Under a minute";
  const rounded = Math.max(1, Math.round(minutes));
  return `${rounded} minute${rounded === 1 ? "" : "s"}`;
}

export function splitThread(value: string, limit: number, numbered: boolean): string[] {
  const clean = value.trim();
  if (!clean) return [];
  const max = Math.max(20, Math.round(limit));
  const rough = chunkWords(clean, max);
  if (!numbered) return rough;
  const total = rough.length;
  return fitNumbers(rough, max, total);
}

function chunkWords(value: string, limit: number): string[] {
  const words = value.split(/\s+/);
  const parts: string[] = [];
  let current = "";
  for (const word of words) {
    if (word.length > limit) {
      if (current) parts.push(current);
      for (let index = 0; index < word.length; index += limit) parts.push(word.slice(index, index + limit));
      current = "";
      continue;
    }
    const next = current ? `${current} ${word}` : word;
    if (next.length <= limit) current = next;
    else {
      if (current) parts.push(current);
      current = word;
    }
  }
  if (current) parts.push(current);
  return parts;
}

function fitNumbers(parts: string[], limit: number, total: number): string[] {
  const width = String(total).length;
  const prefix = (index: number) => `${String(index + 1).padStart(width, " ")}/${total} `;
  const room = limit - prefix(0).length;
  if (room < 20) return parts.map((part, index) => `${index + 1}/${parts.length} ${part}`.slice(0, limit));
  const refit = chunkWords(parts.join(" "), room);
  const finalTotal = refit.length;
  return refit.map((part, index) => `${index + 1}/${finalTotal} ${part}`);
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = secureInt(index + 1);
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function secureInt(max: number): number {
  const limit = Math.floor(0x1_0000_0000 / max) * max;
  const values = new Uint32Array(1);
  let pick = limit;
  while (pick >= limit) {
    crypto.getRandomValues(values);
    pick = values[0] ?? 0;
  }
  return pick % max;
}

const SETS = {
  lower: "abcdefghijkmnopqrstuvwxyz",
  upper: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+?",
  lowerAll: "abcdefghijklmnopqrstuvwxyz",
  upperAll: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbersAll: "0123456789",
};

export function makePassword(length: number, options: { lower: boolean; upper: boolean; numbers: boolean; symbols: boolean; avoidAmbiguous: boolean }): string {
  const pools = [
    options.lower ? (options.avoidAmbiguous ? SETS.lower : SETS.lowerAll) : "",
    options.upper ? (options.avoidAmbiguous ? SETS.upper : SETS.upperAll) : "",
    options.numbers ? (options.avoidAmbiguous ? SETS.numbers : SETS.numbersAll) : "",
    options.symbols ? SETS.symbols : "",
  ].filter(Boolean);
  if (pools.length === 0) throw new Error("Tick at least one kind of character.");
  const all = pools.join("");
  const chars = pools.map((pool) => pool[secureInt(pool.length)] ?? "a");
  while (chars.length < length) chars.push(all[secureInt(all.length)] ?? "a");
  return shuffle(chars).join("");
}
