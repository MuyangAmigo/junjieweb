"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import type { Dictionary } from "@/i18n/dictionaries/en";

interface HeaderProps {
  locale: string;
  dict: Dictionary;
}

export default function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();

  const navLinks = [
    { key: "work", href: `/${locale}/work`, label: dict.nav.work },
    { key: "posts", href: `/${locale}/posts`, label: dict.nav.posts },
    { key: "about", href: `/${locale}/about`, label: dict.nav.about },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg-header)] backdrop-blur-sm"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="page-container">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2.5 sm:py-0 sm:h-14 gap-2 sm:gap-6">
          <div className="flex items-center justify-between sm:justify-start gap-6">
            <Link
              href={`/${locale}`}
              className="text-sm font-semibold text-[var(--text-primary)] tracking-tight shrink-0"
            >
              {profile.name}
            </Link>

            <div className="flex sm:hidden items-center gap-2 -mr-2">
              <LanguageSwitcher currentLocale={locale} />
              <ThemeToggle
                switchToLightLabel={dict.common.switchToLight}
                switchToDarkLabel={dict.common.switchToDark}
              />
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-6">
            <nav aria-label="Primary" className="flex items-center gap-1 -ml-2.5 sm:ml-0">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.key}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`px-2.5 py-1.5 rounded-[var(--radius-sm)] text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "text-[var(--text-primary)] bg-[var(--bg-surface)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden sm:flex items-center gap-2 -mr-2">
              <LanguageSwitcher currentLocale={locale} />
              <ThemeToggle
                switchToLightLabel={dict.common.switchToLight}
                switchToDarkLabel={dict.common.switchToDark}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
