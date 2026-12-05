const KEY = "handy.recent";

export function readRecent(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string").slice(0, 8);
  } catch {
    return [];
  }
}

export function rememberTool(id: string): void {
  const next = [id, ...readRecent().filter((item) => item !== id)].slice(0, 8);
  localStorage.setItem(KEY, JSON.stringify(next));
}

export function clearRecent(): void {
  localStorage.removeItem(KEY);
}
