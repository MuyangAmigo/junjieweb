import { profile } from "@/lib/data";
import { LinkedInIcon, GitHubIcon, EmailIcon } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="page-container py-6 flex items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] tabular">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-1 -mr-2">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="icon-button"
          >
            <LinkedInIcon size={16} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="icon-button"
          >
            <GitHubIcon size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            title="Email"
            className="icon-button"
          >
            <EmailIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
