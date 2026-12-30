import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostsArchive from "@/components/PostsArchive";
import { locales, isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedPosts } from "@/i18n/get-localized-data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  return { title: dict.posts.title, description: dict.posts.subtitle };
}

export default async function PostsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const [dict, posts] = await Promise.all([
    getDictionary(locale as Locale),
    getLocalizedPosts(locale as Locale),
  ]);

  return (
    <div className="page-container pt-12 pb-16 sm:pt-16 sm:pb-24">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold text-[var(--text-primary)] mb-2">
          {dict.posts.title}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {dict.posts.subtitle}
        </p>
      </header>

      <PostsArchive posts={posts} dict={dict.posts} />
    </div>
  );
}
