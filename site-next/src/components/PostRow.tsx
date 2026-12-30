import type { ExternalPost } from "@/lib/data";
import { cleanPostTitle, formatDate } from "@/lib/format";

interface PostRowProps {
  post: ExternalPost;
  tagLabel: string;
  showSummary?: boolean;
  layout?: "table" | "stacked";
}

export default function PostRow({ post, tagLabel, showSummary = false, layout = "table" }: PostRowProps) {
  const title = cleanPostTitle(post.title);
  const date = formatDate(post.date);
  const stacked = layout === "stacked";

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group list-row -mx-3 px-3 py-3.5 rounded-[var(--radius-md)] grid items-baseline gap-y-1 gap-x-4 ${
        stacked ? "grid-cols-[minmax(0,1fr)_auto]" : "grid-cols-1 sm:grid-cols-[minmax(0,1fr)_6.5rem_6.25rem]"
      }`}
    >
      <div className={`min-w-0 ${stacked ? "col-span-2" : ""}`}>
        <span className="block type-role text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
          {title}
          {stacked && (
            <span aria-hidden="true" className="whitespace-nowrap">
              &nbsp;<svg className="inline-block size-4 align-[-0.1em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3h7v7M21 3 10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
              </svg>
            </span>
          )}
        </span>
        {showSummary && (
          <p className={`type-body text-[var(--text-secondary)] mt-1 ${stacked ? "line-clamp-2" : ""}`}>
            {post.summary}
          </p>
        )}
      </div>
      <span className="type-meta text-[var(--text-muted)] sm:text-left">
        {tagLabel}
      </span>
      <time
        dateTime={date}
        className="type-meta-mono text-[var(--text-muted)] sm:text-right whitespace-nowrap"
      >
        {date}
      </time>
    </a>
  );
}
