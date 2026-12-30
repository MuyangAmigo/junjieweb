import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import PostRow from "@/components/PostRow";
import ProjectCard from "@/components/ProjectCard";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedPosts, getLocalizedProjects } from "@/i18n/get-localized-data";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = await getDictionary(locale as Locale);
  const [localizedPosts, localizedProjects] = await Promise.all([
    getLocalizedPosts(locale as Locale),
    getLocalizedProjects(locale as Locale),
  ]);
  const recentPosts = localizedPosts.slice(0, 3);

  const metrics = [
    { value: "1M+", label: dict.home.totalInstalls },
    { value: "130K", label: dict.home.peakUsers },
    { value: "2", label: dict.home.toolkitsShipped },
  ];

  return (
    <div className="page-container pt-12 pb-16 sm:pt-16 sm:pb-24 space-y-16">
      {/* Hero */}
      <section aria-label="Introduction">
        <h1 className="text-3xl font-semibold text-[var(--text-primary)] mb-4">
          {dict.home.heroHeading}
        </h1>
        <p className="text-base text-[var(--text-secondary)] max-w-[60ch] mb-6">
          {dict.home.heroSubtitle}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/${locale}/work`} className="btn-primary">
            {dict.home.exploreWork}
          </Link>
          <Link href={`/${locale}/about`} className="btn-secondary">
            {dict.home.readResume}
          </Link>
          <div className="flex items-center gap-1 -ml-2 sm:ml-0">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.common.githubProfile}
              title="GitHub"
              className="icon-button"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.common.linkedinProfile}
              title="LinkedIn"
              className="icon-button"
            >
              <LinkedInIcon size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Impact metrics */}
      <section
        aria-label="Impact metrics"
        className="grid grid-cols-3 gap-6 py-6 border-y border-[var(--border)]"
      >
        {metrics.map((item) => (
          <div key={item.label}>
            <div className="font-mono text-3xl font-semibold text-[var(--text-primary)] tabular">
              {item.value}
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              {item.label}
            </div>
          </div>
        ))}
      </section>

      {/* Selected work: primary visual anchor */}
      <section aria-label={dict.home.selectedWork}>
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {dict.home.selectedWork}
          </h2>
          <Link
            href={`/${locale}/work`}
            className="text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors duration-150"
          >
            {dict.home.viewAllProjects}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {localizedProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              href={`/${locale}/work/${project.slug}`}
              summary={i === 0 ? dict.home.aiToolkitSummary : dict.home.m365ToolkitSummary}
              variant="compact"
              priority={i === 0}
            />
          ))}
        </div>
      </section>

      {/* Recent writing */}
      <section aria-label={dict.home.recentWriting}>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {dict.home.recentWriting}
          </h2>
          <Link
            href={`/${locale}/posts`}
            className="text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors duration-150"
          >
            {dict.home.viewAllPosts}
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {recentPosts.map((post) => (
            <PostRow
              key={post.url}
              post={post}
              tagLabel={dict.posts.tags[post.tag] ?? post.tag}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
