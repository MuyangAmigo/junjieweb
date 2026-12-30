import { notFound } from "next/navigation";
import Link from "next/link";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { withBasePath } from "@/lib/base-path";

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const href = `/${locale}#experience`;

  return (
    <div className="page-container py-12">
      <meta httpEquiv="refresh" content={`0; url=${withBasePath(href)}`} />
      <Link href={href} className="btn-secondary">{dict.about.workExperience}</Link>
    </div>
  );
}
