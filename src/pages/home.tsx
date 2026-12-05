import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CategoryIcon } from "../components/icons.tsx";
import { Shell, catStyle } from "../components/layout.tsx";
import { usePageMeta } from "../components/seo.tsx";
import { site } from "../config/site.ts";
import { categories, findCategory, popularTools, searchTools, toolId, toolPath, tools, type Tool } from "../data/catalog.ts";
import { clearRecent, readRecent } from "../lib/recent.ts";

export function HomePage() {
  const [query, setQuery] = useState("");
  const [recentIds, setRecentIds] = useState<string[]>(() => readRecent());
  const results = useMemo(() => searchTools(query), [query]);
  const recent = recentIds
    .map((id) => tools.find((tool) => toolId(tool) === id))
    .filter((tool): tool is Tool => Boolean(tool));
  usePageMeta("Handy — free little tools that stay on your phone", site.description);

  return (
    <Shell>
      <section className="hero">
        <h1>{site.tagline}</h1>
        <p className="lede">{tools.length} free tools for ordinary jobs. They run on your phone, and nothing is uploaded.</p>
        <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
          <Label htmlFor="tool-search" className="sr-only">Search tools</Label>
          <Input
            id="tool-search"
            type="search"
            role="searchbox"
            placeholder="Try VAT, crop, QR code…"
            value={query}
            autoComplete="off"
            autoCapitalize="none"
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
              ×
            </button>
          ) : null}
        </form>
      </section>
      {query ? (
        <section aria-live="polite">
          <h2 className="section-title">{results.length === 0 ? "No matches" : `${results.length} tool${results.length === 1 ? "" : "s"}`}</h2>
          {results.length === 0 ? <p className="notice">Nothing matches that. Try a shorter word, like PDF or timer.</p> : <ToolLinks items={results} />}
        </section>
      ) : (
        <>
          <section>
            <h2 className="section-title">Categories</h2>
            <div className="cat-grid">
              {categories.map((category) => (
                <Link key={category.id} to={`/${category.id}`} className="tile" style={catStyle(category)}>
                  <span className="tile-icon"><CategoryIcon id={category.id} /></span>
                  <span>
                    <strong>{category.title}</strong>
                    <span>{tools.filter((tool) => tool.category === category.id).length} tools</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
          <section>
            <h2 className="section-title">Popular</h2>
            <div className="pills">
              {popularTools().map((tool) => {
                const category = findCategory(tool.category);
                return (
                  <Link key={toolId(tool)} to={toolPath(tool)} className="pill" style={category ? catStyle(category) : undefined}>
                    <span className="dot" />
                    {tool.title}
                  </Link>
                );
              })}
            </div>
          </section>
          {recent.length > 0 ? (
            <section data-testid="recent">
              <h2 className="section-title">
                Recently used
                <Button type="button" variant="ghost" onClick={() => { clearRecent(); setRecentIds([]); }}>Clear</Button>
              </h2>
              <ToolLinks items={recent} />
            </section>
          ) : null}
        </>
      )}
    </Shell>
  );
}

function ToolLinks({ items }: { items: Tool[] }) {
  return (
    <div className="tool-grid">
      {items.map((tool) => {
        const category = findCategory(tool.category);
        return (
          <Link key={toolId(tool)} to={toolPath(tool)} className="tool-card" style={category ? catStyle(category) : undefined}>
            <strong>{tool.title}</strong>
            <small>{tool.description}</small>
          </Link>
        );
      })}
    </div>
  );
}
