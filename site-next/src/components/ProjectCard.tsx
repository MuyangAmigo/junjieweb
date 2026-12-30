import Link from "next/link";
import SiteImage from "@/components/SiteImage";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  href: string;
  summary?: string;
  variant?: "compact" | "featured";
  priority?: boolean;
}

export default function ProjectCard({
  project,
  href,
  summary,
  variant = "compact",
  priority = false,
}: ProjectCardProps) {
  const text = summary ?? project.description;
  const visibleStats = variant === "featured" ? project.stats.slice(0, 3) : project.stats.slice(0, 2);

  return (
    <Link href={href} className="group flex flex-col h-full media-card">
      {project.heroImage && (
        <div className="media-frame aspect-[16/9]">
          <SiteImage
            src={project.heroImage}
            alt={project.title}
            width={960}
            height={540}
            className="w-full h-full object-cover"
            priority={priority}
          />
        </div>
      )}

      <div className={`flex-1 flex flex-col ${variant === "featured" ? "p-4 sm:p-5" : "p-4"}`}>
        {variant === "featured" ? (
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-2">
            <h3 className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular shrink-0">
              {project.period}
            </span>
          </div>
        ) : (
          <div className="mb-2">
            <h3 className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[var(--text-muted)] tabular mt-0.5">
              {project.period}
            </p>
          </div>
        )}

        <p className="text-sm text-[var(--text-secondary)] mb-4 flex-1">
          {text}
        </p>

        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 pt-3 border-t border-[var(--border)]">
          {visibleStats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-1.5">
              <span className="font-mono text-sm font-semibold text-[var(--text-primary)] tabular">
                {stat.value}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
