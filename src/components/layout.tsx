import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Category } from "../data/catalog.ts";
import { site } from "../config/site.ts";
import { Mark } from "./icons.tsx";

export function catStyle(category: Category): CSSProperties {
  return {
    "--cat": category.colour,
    "--on-cat": category.ink === "dark" ? "#241c18" : "#ffffff",
    "--soft": category.soft,
  } as CSSProperties;
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <Mark />
          <span>Handy</span>
        </Link>
        <Link to="/about" className="about-link">About</Link>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function Footer() {
  const tip = site.tipJar.enabled && site.tipJar.href;
  const sponsor = site.sponsor.enabled && site.sponsor.name;
  return (
    <footer className="footer">
      <p>Handy runs in your browser. Photos, PDFs and numbers stay on this device. There is no account and no tracking.</p>
      {/* SPONSOR SLOT: hidden until site.sponsor.enabled is true in src/config/site.ts */}
      {sponsor ? (
        <aside className="sponsor" aria-label="Sponsor">
          <p className="muted">Sponsor</p>
          {site.sponsor.href ? <a href={site.sponsor.href}>{site.sponsor.name}</a> : <strong>{site.sponsor.name}</strong>}
          {site.sponsor.message ? <p>{site.sponsor.message}</p> : null}
        </aside>
      ) : null}
      {/* TIP JAR: hidden until site.tipJar.enabled is true in src/config/site.ts */}
      {tip ? (
        <p className="tip">
          <a href={site.tipJar.href}>{site.tipJar.label}</a>
        </p>
      ) : null}
    </footer>
  );
}
