import { notFound } from "next/navigation";
import Link from "next/link";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { withBasePath } from "@/lib/base-path";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <div className="page-container py-12">
      <meta httpEquiv="refresh" content={`0; url=${withBasePath(`/${locale}`)}`} />
      <Link href={`/${locale}`} className="btn-secondary">{dict.common.backToHome}</Link>
    </div>
  );
}
