import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Zur Startseite">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary font-display text-sm font-extrabold tracking-tight text-primary-foreground">
        BS
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[15px] font-extrabold tracking-tight text-foreground sm:text-base">
          Bausinger Sabine
        </span>
        <span
          className={`block text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground ${compact ? "hidden sm:block" : ""}`}
        >
          Dienstleistungsservice
        </span>
      </span>
    </Link>
  );
}
