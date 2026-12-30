import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteImage from "@/components/SiteImage";
import ProjectCard from "@/components/ProjectCard";
import { CaseStudyIcon, GitHubIcon } from "@/components/Icons";
import { projects } from "@/lib/data";
import type {
  Persona,
  JourneyStep,
  UserStory,
  Feature,
  ArchitectureLayer,
  ArchitectureInsight,
  ProblemArea,
} from "@/lib/data";
import { locales, isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedProjects } from "@/i18n/get-localized-data";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const localizedProjects = await getLocalizedProjects(locale as Locale);
  const project = localizedProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Not Found" };
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const [dict, localizedProjects] = await Promise.all([
    getDictionary(locale as Locale),
    getLocalizedProjects(locale as Locale),
  ]);
  const project = localizedProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = localizedProjects.filter((p) => p.slug !== project.slug).slice(0, 1);

  const personaLabels: Record<Persona["type"], string> = {
    primary: dict.work.primaryUser,
    secondary: dict.work.secondaryUser,
    extended: dict.work.additionalUser,
  };

  return (
    <div className="page-container pt-10 pb-16 sm:pt-14 sm:pb-24 space-y-14">
      {/* Header */}
      <header>
        <Link
          href={`/${locale}#experience`}
          className="inline-block type-action text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 mb-6"
        >
          {dict.about.workExperience}
        </Link>

        <h1 lang="en" className="type-h1 text-[var(--text-primary)] mb-2.5">
          {project.title}
        </h1>

        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[var(--text-muted)] mb-4">
          <span className="type-meta">{project.team}</span>
          <span className="type-meta-mono">{project.period}</span>
        </div>

        <p className="type-intro text-[var(--text-secondary)] max-w-[62ch] mb-6">
          {project.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {project.marketplaceUrl && (
            <a
              href={project.marketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              {dict.work.installInVsCode}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.work.viewSource}
              title={dict.work.viewSource}
              className="icon-button bg-[var(--bg-surface)]"
            >
              <GitHubIcon size={18} />
            </a>
          )}
        </div>
      </header>

      {/* Primary visual anchor */}
      {project.heroImage && (
        <div className="media-card">
          <div className="media-frame aspect-[16/9]">
            <SiteImage
              src={project.heroImage}
              alt={project.title}
              width={960}
              height={540}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Key metrics */}
      <section
        aria-label="Project metrics"
        className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-y border-[var(--border)]"
      >
        {project.stats.map((stat) => (
          <div key={stat.label}>
            <div className="type-metric text-[var(--text-primary)]">
              {stat.value}
            </div>
            <div className="type-metric-label text-[var(--text-muted)] mt-1.5">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Problem */}
      <section>
        <h2 className="type-section text-[var(--text-primary)] mb-3">
          {dict.work.problemStatement}
        </h2>
        <p className="type-role text-[var(--text-primary)] mb-2">
          {project.problemStatement.title}
        </p>
        <p className="type-body text-[var(--text-secondary)] max-w-[65ch] mb-6">
          {project.problemStatement.subtitle}
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {project.problemStatement.areas.map((area: ProblemArea) => (
            <div key={area.title} className="surface-block p-5">
              <div className="text-[var(--text-secondary)] mb-3">
                <CaseStudyIcon name={area.icon} size={18} />
              </div>
              <h3 className="type-project-title text-[var(--text-primary)] mb-1.5">
                {area.title}
              </h3>
              <p className="type-body text-[var(--text-secondary)]">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Users */}
      <section className="pt-10 border-t border-[var(--border)]">
        <h2 className="type-section text-[var(--text-primary)] mb-6">
          {dict.work.userPersonas}
        </h2>
        <div className="space-y-4">
          {project.personas.map((persona: Persona) => (
            <div key={persona.title} className="surface-block p-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                <h3 className="type-project-title text-[var(--text-primary)]">
                  {persona.title}
                </h3>
                <span className="type-meta text-[var(--text-muted)]">
                  {personaLabels[persona.type]}
                </span>
              </div>
              <p className="type-body text-[var(--text-secondary)] mb-3">
                {persona.description}
              </p>
              <ul className="list-disc pl-4 space-y-1.5 type-body text-[var(--text-secondary)] marker:text-[var(--text-muted)]">
                {persona.goals.map((goal: string) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow (real sequential steps) */}
      <section className="pt-10 border-t border-[var(--border)]">
        <h2 className="type-section text-[var(--text-primary)] mb-2">
          {dict.work.userJourney}
        </h2>
        <p className="type-body text-[var(--text-secondary)] mb-6">
          {project.journey.title}
        </p>
        <ol className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {project.journey.steps.map((step: JourneyStep) => (
            <li
              key={step.step}
              className="py-5 grid grid-cols-[2rem_1fr] gap-4 items-baseline"
            >
              <span className="font-mono text-sm font-semibold text-[var(--text-muted)] tabular">
                {step.step}
              </span>
              <div className="min-w-0">
                <h3 className="type-project-title text-[var(--text-primary)] mb-1">
                  {step.title}
                </h3>
                <p className="type-body text-[var(--text-secondary)]">
                  {step.description}
                </p>
                <p className="type-meta text-[var(--text-muted)] mt-2">
                  {dict.work.challenge}: {step.painPoint}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* User stories */}
      <section className="pt-10 border-t border-[var(--border)]">
        <h2 className="type-section text-[var(--text-primary)] mb-4">
          {dict.work.userStories}
        </h2>
        <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {project.userStories.map((story: UserStory, i: number) => (
            <div key={i} className="py-4">
              <p className="type-meta text-[var(--text-muted)]">
                As {story.as}
              </p>
              <p className="type-role text-[var(--text-primary)] mt-1">
                I want to {story.want}
              </p>
              <p className="type-body text-[var(--text-secondary)] mt-0.5">
                So that {story.soThat}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="pt-10 border-t border-[var(--border)]">
        <h2 className="type-section text-[var(--text-primary)] mb-6">
          {dict.work.features}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {project.features.map((feature: Feature) => (
            <div key={feature.title} className="surface-block p-5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[var(--text-secondary)]">
                  <CaseStudyIcon name={feature.icon} size={18} />
                </span>
                <span className="type-meta text-[var(--text-muted)]">
                  {feature.badge}
                </span>
              </div>
              <h3 className="type-project-title text-[var(--text-primary)] mb-1.5">
                {feature.title}
              </h3>
              <p className="type-body text-[var(--text-secondary)] mb-3 flex-1">
                {feature.description}
              </p>
              <p className="type-meta text-[var(--text-muted)] tabular">
                {feature.metric}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="pt-10 border-t border-[var(--border)]">
        <h2 className="type-section text-[var(--text-primary)] mb-6">
          {dict.work.technicalArchitecture}
        </h2>

        <div className="surface-block p-5 sm:p-6 mb-8">
          <div className="space-y-4">
            {project.architecture.layers.map((layer: ArchitectureLayer, i: number) => (
              <div key={layer.label}>
                <div className="type-meta font-medium text-[var(--text-muted)] mb-2">
                  {layer.label}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {layer.boxes.map((box) => (
                    <div
                      key={box.name}
                      className="px-3.5 py-2.5 rounded-[var(--radius-md)] bg-[var(--bg)]"
                    >
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        {box.name}
                      </div>
                      <div className="type-meta text-[var(--text-muted)]">
                        {box.detail}
                      </div>
                    </div>
                  ))}
                </div>
                {layer.connectorLabel && i < project.architecture.layers.length - 1 && (
                  <div className="flex items-center gap-3 mt-3 text-[var(--text-muted)]">
                    <span className="inline-block w-px h-4 bg-[var(--border-hover)] ml-3" aria-hidden="true" />
                    <span className="type-meta-mono">{layer.connectorLabel}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="type-meta text-[var(--text-muted)] mt-6 pt-4 border-t border-[var(--border)]">
            {project.architecture.techBadges.join(", ")}
          </p>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {project.architecture.insights.map((insight: ArchitectureInsight) => (
            <div key={insight.title} className="py-4">
              <h3 className="type-project-title text-[var(--text-primary)] mb-1">
                {insight.title}
              </h3>
              <p className="type-body text-[var(--text-secondary)]">
                {insight.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related project */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[var(--border)]">
          <h2 className="type-section text-[var(--text-primary)] mb-5">
            {dict.work.relatedProjects}
          </h2>
          {related.map((rp) => (
            <ProjectCard
              key={rp.slug}
              project={rp}
              href={`/${locale}/work/${rp.slug}`}
              variant="featured"
            />
          ))}
        </section>
      )}
    </div>
  );
}
