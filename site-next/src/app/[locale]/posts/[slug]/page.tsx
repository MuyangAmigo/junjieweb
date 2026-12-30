import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { locales, isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

// Generate for all locales; content stays English while chrome is translated
export async function generateStaticParams() {
  const posts = getAllPosts();
  return locales.flatMap((locale) =>
    posts.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: `${post.title}, Junjie Li` };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const [dict, post] = await Promise.all([
    getDictionary(locale as Locale),
    getPostBySlug(slug),
  ]);
  if (!post || post.draft) notFound();

  const date = formatDate(post.date);

  return (
    <article className="page-container pt-10 pb-16 sm:pt-14 sm:pb-24">
      <Link
        href={`/${locale}/posts`}
        className="inline-block type-action text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 mb-6"
      >
        {dict.posts.allPosts}
      </Link>

      <header className="mb-10 pb-6 border-b border-[var(--border)]">
        <h1 lang="en" className="type-h1 text-[var(--text-primary)] mb-3">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[var(--text-muted)]">
          <time dateTime={date} className="type-meta-mono">{date}</time>
          <span className="type-meta-mono">{post.readingTime}</span>
          {post.categories.map((cat) => (
            <span key={cat} className="type-meta text-[var(--text-secondary)]">
              {cat}
            </span>
          ))}
        </div>
        {post.tags.length > 0 && (
          <p className="type-meta text-[var(--text-muted)] mt-3">
            {post.tags.join(", ")}
          </p>
        )}
      </header>

      <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
