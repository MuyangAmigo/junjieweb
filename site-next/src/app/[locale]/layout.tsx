import { notFound } from "next/navigation";
import { locales, isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import SetLang from "@/components/SetLang";
import SiteControls from "@/components/SiteControls";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <SetLang locale={locale} />
      <Header locale={locale} dict={dict} />
      <main id="main-content" lang={locale} tabIndex={-1} className="flex-1 scroll-mt-24">{children}</main>
      <div className="site-dock">
        <ScrollToTop label={dict.common.scrollToTop} />
        <SiteControls locale={locale} dict={dict} />
      </div>
    </>
  );
}
