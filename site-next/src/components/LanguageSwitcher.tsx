"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

const localeLabels: Record<Locale, string> = {
  en: "EN",
  zh: "\u4e2d",
  ja: "\u65e5",
};

const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "\u4e2d\u6587",
  ja: "\u65e5\u672c\u8a9e",
};

export default function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const pathname = usePathname();
  const pathWithoutLocale = "/" + pathname.split("/").slice(2).join("/");
  const cleanPath = pathWithoutLocale === "/" ? "" : pathWithoutLocale;

  return (
    <div
      className="flex items-center gap-0.5 p-0.5 rounded-[var(--radius-md)] bg-[var(--bg-surface)]"
      role="group"
      aria-label="Language"
    >
      {locales.map((locale) => {
        const active = locale === currentLocale;
        return (
          <Link
            key={locale}
            href={`/${locale}${cleanPath}`}
            aria-current={active ? "true" : undefined}
            aria-label={localeNames[locale]}
            title={localeNames[locale]}
            className={`px-2 py-1 rounded-[var(--radius-sm)] text-xs font-medium transition-colors duration-150 ${
              active
                ? "text-[var(--text-primary)] bg-[var(--bg)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {localeLabels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
