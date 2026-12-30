import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/ProjectCard";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocalizedProjects } from "@/i18n/get-localized-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  return { title: dict.work.projects, description: dict.work.subtitle };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const [dict, projects] = await Promise.all([
    getDictionary(locale as Locale),
    getLocalizedProjects(locale as Locale),
  ]);

  return (
    <div className="page-container pt-12 pb-16 sm:pt-16 sm:pb-24">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold text-[var(--text-primary)] mb-2">
          {dict.work.projects}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {dict.work.subtitle}
        </p>
      </header>

      <div className="space-y-8">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            href={`/${locale}/work/${project.slug}`}
            variant="featured"
            priority={i === 0}
          />
        ))}
      </div>
    </div>
  );
}
