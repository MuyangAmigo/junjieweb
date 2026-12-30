import Link from "next/link";
import { notFound } from "next/navigation";
import SiteImage from "@/components/SiteImage";
import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, MapPinIcon } from "@/components/Icons";
import HighlightedText from "@/components/HighlightedText";
import PostRow from "@/components/PostRow";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  getLocalizedProfile,
  getLocalizedExperience,
  getLocalizedEducation,
  getLocalizedSkills,
  getLocalizedPosts,
  getLocalizedProjects,
} from "@/i18n/get-localized-data";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const [dict, localizedProfile, experience, education, skills, posts, projects] = await Promise.all([
    getDictionary(locale as Locale),
    getLocalizedProfile(locale as Locale),
    getLocalizedExperience(locale as Locale),
    getLocalizedEducation(locale as Locale),
    getLocalizedSkills(locale as Locale),
    getLocalizedPosts(locale),
    getLocalizedProjects(locale),
  ]);
  const recentPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const metrics = [
    { value: "1M+", label: dict.home.totalInstalls },
    { value: "130K", label: dict.home.peakUsers },
    { value: "2", label: dict.home.toolkitsShipped },
  ];

  return (
    <div className="page-container pt-10 pb-24 sm:pt-16 sm:pb-28">
      <a href="#intro" className="skip-link">{dict.common.skipToContent}</a>
      <div className="space-y-14 sm:space-y-16">
        {/* 1. Profile & Introduction + 2. Impact Metrics */}
        <section id="intro" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-5">
            <SiteImage
              src="/images/profile_photo.jpeg"
              alt={profile.name}
              width={64}
              height={64}
              className="rounded-full object-cover shrink-0"
              style={{ width: 64, height: 64 }}
              priority
            />
            <div className="min-w-0">
              <h1 lang="en" className="type-h1 text-[var(--text-primary)]">
                {profile.name}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 type-title text-[var(--text-secondary)] mt-1.5">
                <span>
                  {localizedProfile.title}, {profile.company}
                </span>
                <span className="inline-flex items-center gap-1 type-meta text-[var(--text-muted)]">
                  <MapPinIcon size={13} className="shrink-0" />
                  <span>{profile.location}</span>
                </span>
              </div>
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

          <p className="type-intro text-[var(--text-secondary)] max-w-[65ch]">
            {localizedProfile.bio}
          </p>

          <dl className="grid grid-cols-3 gap-4 sm:gap-6 mt-8 pt-7 border-t border-[var(--border)]">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <dt className="order-2 type-metric-label text-[var(--text-muted)] mt-1.5">
                  {metric.label}
                </dt>
                <dd className="type-metric text-[var(--text-primary)]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Experience */}
        <section id="experience" className="scroll-mt-24 pt-10 sm:pt-12 border-t border-[var(--border)]">
          <h2 className="type-section text-[var(--text-primary)] mb-7">
            {dict.about.workExperience}
          </h2>
          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.company}>
                <h3 lang="en" className="type-entity text-[var(--text-primary)] mb-3.5">
                  {exp.company}
                </h3>
                <div className="space-y-7">
                  {exp.roles.map((role) => (
                    <div key={role.title}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-0.5 mb-2.5">
                        <p className="type-role text-[var(--text-primary)]">
                          {role.title}
                        </p>
                        <span className="type-meta-mono text-[var(--text-muted)] shrink-0">
                          {role.period}
                        </span>
                      </div>
                      <ul className="list-disc pl-4 space-y-2 type-body text-[var(--text-secondary)] marker:text-[var(--text-muted)]">
                        {role.bullets.map((bullet) => (
                          <li key={bullet}>
                            <HighlightedText text={bullet} highlights={role.highlights} />
                          </li>
                        ))}
                      </ul>
                      {projects
                        .filter((project) => role.projectSlugs.includes(project.slug))
                        .map((project) => (
                          <div
                            key={project.slug}
                            className="mt-5 border-l-2 border-[var(--border-hover)] pl-4 sm:pl-5 py-0.5"
                          >
                            <Link
                              href={`/${locale}/work/${project.slug}`}
                              lang="en"
                              className="group inline-flex items-center gap-1.5 py-1 -my-1 type-project-title text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                            >
                              <span className="underline underline-offset-4 decoration-1">
                                {project.title}
                              </span>
                              <span aria-hidden="true">&rarr;</span>
                            </Link>
                            <p className="type-body text-[var(--text-secondary)] mt-1.5">
                              <HighlightedText
                                text={project.description}
                                highlights={project.descriptionHighlights}
                              />
                            </p>
                            <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-3 type-meta text-[var(--text-muted)]">
                              {project.features.slice(0, 3).map((feature) => (
                                <li key={feature.title}>{feature.title}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Education */}
        <section id="education" className="scroll-mt-24 pt-10 sm:pt-12 border-t border-[var(--border)]">
          <h2 className="type-section text-[var(--text-primary)] mb-7">
            {dict.about.education}
          </h2>
          <div className="space-y-7">
            {education.map((edu) => (
              <div key={edu.school}>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-0.5">
                  <h3 lang="en" className="type-entity text-[var(--text-primary)]">
                    {edu.school}
                  </h3>
                  <span className="type-meta-mono text-[var(--text-muted)] shrink-0">
                    {edu.period}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 type-body text-[var(--text-secondary)] mt-1.5">
                  <span>{edu.degree}</span>
                  <span className="type-meta-mono text-[var(--text-muted)]">
                    {dict.about.gpa} {edu.gpa}
                  </span>
                </div>
                {"dualDegree" in edu && edu.dualDegree && (
                  <p className="type-body text-[var(--text-secondary)] mt-2">
                    {edu.dualDegree}
                  </p>
                )}
                {"publication" in edu && edu.publication && (
                  <p className="type-meta text-[var(--text-muted)] mt-1.5">
                    {edu.publication}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 5. Skills */}
        <section id="skills" className="scroll-mt-24 pt-10 sm:pt-12 border-t border-[var(--border)]">
          <h2 className="type-section text-[var(--text-primary)] mb-5">
            {dict.about.technicalSkills}
          </h2>
          <dl className="divide-y divide-[var(--border)]">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-y-1 gap-x-6 items-baseline"
              >
                <dt className="text-[0.9375rem] font-medium leading-[1.5] text-[var(--text-primary)]">
                  {category}
                </dt>
                <dd className="type-body text-[var(--text-secondary)]">
                  {(items as string[]).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 6. Writing */}
        <section id="writing" className="scroll-mt-24 pt-10 sm:pt-12 border-t border-[var(--border)]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 mb-2">
            <h2 className="type-section text-[var(--text-primary)]">
              {dict.about.writing}
            </h2>
            <Link
              href={`/${locale}/posts`}
              className="inline-flex items-center min-h-11 type-action text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              {dict.home.viewAllPosts}
              <span aria-hidden="true" className="ml-2">&rarr;</span>
            </Link>
          </div>
          <p className="type-body text-[var(--text-secondary)] mb-5">{dict.posts.subtitle}</p>
          <div className="divide-y divide-[var(--border)]">
            {recentPosts.map((post) => (
              <PostRow key={post.url} post={post} tagLabel={dict.posts.tags[post.tag]} showSummary layout="stacked" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
