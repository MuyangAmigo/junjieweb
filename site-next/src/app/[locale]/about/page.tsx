import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteImage from "@/components/SiteImage";
import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, MapPinIcon } from "@/components/Icons";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getLocalizedProfile,
  getLocalizedExperience,
  getLocalizedEducation,
  getLocalizedSkills,
} from "@/i18n/get-localized-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);
  return {
    title: dict.about.title,
    description: `${profile.name}, ${profile.title} at ${profile.company}`,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const [dict, localizedProfile, experience, education, skills] = await Promise.all([
    getDictionary(locale as Locale),
    getLocalizedProfile(locale as Locale),
    getLocalizedExperience(locale as Locale),
    getLocalizedEducation(locale as Locale),
    getLocalizedSkills(locale as Locale),
  ]);

  const sections = [
    { id: "intro", label: dict.about.introduction },
    { id: "experience", label: dict.about.workExperience },
    { id: "education", label: dict.about.education },
    { id: "skills", label: dict.about.technicalSkills },
  ];

  return (
    <div className="page-container pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="flex flex-col md:flex-row gap-12">
        <aside className="hidden md:block w-[168px] shrink-0">
          <div className="sticky top-24">
            <SiteImage
              src="/images/profile_photo.jpeg"
              alt={profile.name}
              width={96}
              height={96}
              className="rounded-full object-cover mb-4"
              style={{ width: 96, height: 96 }}
              priority
            />
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] mb-6">
              <MapPinIcon size={14} className="shrink-0" />
              <span>{profile.location}</span>
            </div>
            <nav aria-label="Sections" className="space-y-0.5 -ml-2.5">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block px-2.5 py-1.5 rounded-[var(--radius-sm)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] list-row"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="flex-1 min-w-0 space-y-14">
          {/* Overview */}
          <section id="intro" className="scroll-mt-24">
            <div className="flex items-center gap-4 mb-5">
              <SiteImage
                src="/images/profile_photo.jpeg"
                alt={profile.name}
                width={64}
                height={64}
                className="md:hidden rounded-full object-cover shrink-0"
                style={{ width: 64, height: 64 }}
                priority
              />
              <div>
                <h1 className="text-3xl font-semibold text-[var(--text-primary)]">
                  {profile.name}
                </h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  {profile.title}, {profile.company}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-6">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                {dict.about.sendEmail}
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
            </div>

            <p className="text-base text-[var(--text-secondary)]">
              {localizedProfile.bio}
            </p>
          </section>

          {/* Experience */}
          <section id="experience" className="scroll-mt-24 pt-10 border-t border-[var(--border)]">
            <h2 className="text-base font-semibold text-[var(--text-primary)] mb-6">
              {dict.about.workExperience}
            </h2>
            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.company}>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                    {exp.company}
                  </h3>
                  <div className="space-y-6">
                    {exp.roles.map((role) => (
                      <div key={role.title}>
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                          <p className="text-sm text-[var(--text-secondary)]">
                            {role.title}
                          </p>
                          <span className="font-mono text-xs text-[var(--text-muted)] tabular shrink-0">
                            {role.period}
                          </span>
                        </div>
                        <ul className="list-disc pl-4 space-y-1.5 text-sm text-[var(--text-secondary)] marker:text-[var(--text-muted)]">
                          {role.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section id="education" className="scroll-mt-24 pt-10 border-t border-[var(--border)]">
            <h2 className="text-base font-semibold text-[var(--text-primary)] mb-6">
              {dict.about.education}
            </h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.school}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {edu.school}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)] mt-1">
                    <span>{edu.degree}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular">
                      {dict.about.gpa} {edu.gpa}
                    </span>
                  </div>
                  {"dualDegree" in edu && edu.dualDegree && (
                    <p className="text-sm text-[var(--text-secondary)] mt-2">
                      {edu.dualDegree}
                    </p>
                  )}
                  {"publication" in edu && edu.publication && (
                    <p className="text-xs text-[var(--text-muted)] mt-1.5">
                      {edu.publication}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-24 pt-10 border-t border-[var(--border)]">
            <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">
              {dict.about.technicalSkills}
            </h2>
            <dl className="divide-y divide-[var(--border)]">
              {Object.entries(skills).map(([category, items]) => (
                <div
                  key={category}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-y-1 gap-x-6"
                >
                  <dt className="text-sm font-medium text-[var(--text-primary)]">
                    {category}
                  </dt>
                  <dd className="text-sm text-[var(--text-secondary)]">
                    {(items as string[]).join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
