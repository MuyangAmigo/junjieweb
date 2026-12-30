import type { ExternalPost } from "@/lib/data";
import { cleanPostTitle, formatDate } from "@/lib/format";

interface PostRowProps {
  post: ExternalPost;
  tagLabel: string;
  showSummary?: boolean;
}

export default function PostRow({ post, tagLabel, showSummary = false }: PostRowProps) {
  const title = cleanPostTitle(post.title);
  const date = formatDate(post.date);

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group list-row -mx-3 px-3 py-3.5 rounded-[var(--radius-md)] grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_6.5rem_6.25rem] items-baseline gap-y-1 sm:gap-x-4"
    >
      <div className="min-w-0">
        <span className="block text-base font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
          {title}
        </span>
        {showSummary && (
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {post.summary}
          </p>
        )}
      </div>
      <span className="text-xs text-[var(--text-muted)] sm:text-left">
        {tagLabel}
      </span>
      <time
        dateTime={date}
        className="font-mono text-xs text-[var(--text-muted)] tabular sm:text-right whitespace-nowrap"
      >
        {date}
      </time>
    </a>
  );
}
