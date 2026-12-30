"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";

const switchLabels: Record<Locale, string> = {
  zh: "\u5207\u6362\u5230\u4e2d\u6587",
  en: "Switch to English",
};

export default function LanguageSwitcher({
  currentLocale,
}: {
  currentLocale: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const cleanPath = pathname.split("/").slice(2).join("/");
  const target: Locale = currentLocale === "zh" ? "en" : "zh";
  const href = `/${target}${cleanPath ? `/${cleanPath}` : ""}`;
  const label = switchLabels[target];

  const icon =
    target === "en" ? (
      <svg className="lang-toggle-icon" data-lang-icon="en" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" />
        <path d="M10.4 8.5H6.8v7h3.6M6.8 12h3M12.9 15.5v-7l4.3 7v-7" />
      </svg>
    ) : (
      <svg className="lang-toggle-icon" data-lang-icon="zh" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" />
        <rect x="6.8" y="9" width="10.4" height="5.4" rx="0.8" />
        <path d="M12 6.5v11" />
      </svg>
    );

  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
      className="capsule-button lang-toggle"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }
        const suffix = `${window.location.search}${window.location.hash}`;
        if (suffix) {
          event.preventDefault();
          router.push(`${href}${suffix}`);
        }
      }}
    >
      {icon}
    </Link>
  );
}
