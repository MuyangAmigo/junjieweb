"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries/en";

interface HeaderProps {
  locale: string;
  dict: Dictionary;
}

export default function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname().replace(/\/$/, "");
  const isHome = pathname === `/${locale}`;
  if (isHome) return null;

  return (
    <header
      className="sticky top-0 z-40 bg-[var(--bg-header)] backdrop-blur-sm"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <a href="#main-content" className="skip-link">{dict.common.skipToContent}</a>
      <div className="page-container flex items-center py-4">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 min-h-11 type-action text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          {dict.common.backToHome}
        </Link>
      </div>
    </header>
  );
}
