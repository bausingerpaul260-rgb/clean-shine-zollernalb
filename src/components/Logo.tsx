import { Link } from "@tanstack/react-router";

import logoMark from "@/assets/logo-mark.png";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Zur Startseite">
      <img
        src={logoMark}
        alt="Logo Bausinger Sabine Dienstleistungsservice"
        width={816}
        height={816}
        className="h-11 w-11 shrink-0 object-contain"
      />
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
