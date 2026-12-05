export function Mark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#FFF8F3" stroke="#241C18" strokeWidth="3" />
      <circle cx="22" cy="22" r="8" fill="#D81B60" />
      <circle cx="42" cy="22" r="8" fill="#1565C0" />
      <circle cx="22" cy="42" r="8" fill="#0E7C4A" />
      <circle cx="42" cy="42" r="8" fill="#E6A100" />
    </svg>
  );
}

export function CategoryIcon({ id }: { id: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "photos") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" {...common} />
        <circle cx="12" cy="12" r="3" {...common} />
      </svg>
    );
  }
  if (id === "pdf") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z" {...common} />
        <path d="M14 3.5V9h5" {...common} />
      </svg>
    );
  }
  if (id === "text") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 7h14M5 12h14M5 17h9" {...common} />
      </svg>
    );
  }
  if (id === "money") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <text x="12" y="17" textAnchor="middle" fontSize="16" fontFamily="Fredoka Variable, sans-serif" fill="currentColor">£</text>
      </svg>
    );
  }
  if (id === "convert") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 7h10l-2.5-2.5M17 17H7l2.5 2.5" {...common} />
      </svg>
    );
  }
  if (id === "everyday") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" {...common} />
        <path d="M12 8.5V12l2.5 2" {...common} />
      </svg>
    );
  }
  if (id === "design") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="8" cy="9" r="2.2" fill="currentColor" />
        <circle cx="14" cy="8" r="2.2" fill="currentColor" />
        <circle cx="16" cy="14" r="2.2" fill="currentColor" />
        <circle cx="9" cy="15" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 16.5c0-4 2.4-6 6-6s6 2 6 6" {...common} />
      <path d="M8 16.5h8v2.2a1.3 1.3 0 0 1-1.3 1.3H9.3A1.3 1.3 0 0 1 8 18.7z" {...common} />
    </svg>
  );
}
