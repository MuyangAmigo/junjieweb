"use client";

import { useEffect, useMemo, useState } from "react";
import type { ExternalPost } from "@/lib/data";
import PostRow from "@/components/PostRow";
import { cleanPostTitle, formatDate } from "@/lib/format";
import type { Dictionary } from "@/i18n/dictionaries/en";

type TagKey = ExternalPost["tag"];

const TAG_KEYS: TagKey[] = [
  "Release",
  "Feature",
  "Tutorial",
  "Integration",
  "Announcement",
];

interface PostsArchiveProps {
  posts: ExternalPost[];
  dict: Dictionary["posts"];
}

export default function PostsArchive({ posts, dict }: PostsArchiveProps) {
  const [activeTag, setActiveTag] = useState<string>("all");

  useEffect(() => {
    const readFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const tag = params.get("tag");
      setActiveTag(tag ? tag.toLowerCase() : "all");
    };

    readFromUrl();
    window.addEventListener("popstate", readFromUrl);
    return () => window.removeEventListener("popstate", readFromUrl);
  }, []);

  const updateTag = (tag: string) => {
    const normalized = tag.toLowerCase();
    setActiveTag(normalized);

    const url = new URL(window.location.href);
    if (normalized === "all") {
      url.searchParams.delete("tag");
    } else {
      url.searchParams.set("tag", normalized);
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  };

  const [featured, ...rest] = posts;

  const filteredPosts = useMemo(() => {
    const pool = activeTag === "all" ? rest : posts;
    if (activeTag === "all") return pool;
    return pool.filter((post) => post.tag.toLowerCase() === activeTag);
  }, [activeTag, posts, rest]);

  const grouped = useMemo(() => {
    const map: Record<string, ExternalPost[]> = {};
    for (const post of filteredPosts) {
      const year = formatDate(post.date).slice(0, 4) || "Undated";
      if (!map[year]) map[year] = [];
      map[year].push(post);
    }
    return map;
  }, [filteredPosts]);

  const years = useMemo(
    () => Object.keys(grouped).sort((a, b) => b.localeCompare(a)),
    [grouped]
  );

  const visibleCount = activeTag === "all" ? posts.length : filteredPosts.length;

  const getTagLabel = (tag: TagKey) => dict.tags[tag] ?? tag;

  return (
    <div>
      {activeTag === "all" && featured && (
        <section className="mb-12" aria-label={dict.latest}>
          <a
            href={featured.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block surface-block list-row p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <span className="inline-block px-2 py-0.5 rounded-[var(--radius-sm)] text-xs font-medium bg-[var(--accent-subtle)] text-[var(--accent)]">
                {dict.latest}
              </span>
              <time
                dateTime={formatDate(featured.date)}
                className="font-mono text-xs text-[var(--text-muted)] tabular"
              >
                {formatDate(featured.date)}
              </time>
            </div>
            <h2 className="text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150 mb-2">
              {cleanPostTitle(featured.title)}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              {featured.summary}
            </p>
            <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
              <span>{getTagLabel(featured.tag)}</span>
              <span>{featured.source}</span>
            </div>
          </a>
        </section>
      )}

      {/* Filter controls placed directly above the list they change */}
      <div className="flex items-start justify-between gap-4 pb-4 mb-2 border-b border-[var(--border)]">
        <div
          className="flex flex-wrap items-center gap-1 -ml-2.5"
          role="group"
          aria-label={dict.filterByTag}
        >
          <button
            type="button"
            onClick={() => updateTag("all")}
            aria-pressed={activeTag === "all"}
            className={`px-2.5 py-1 rounded-[var(--radius-sm)] text-xs font-medium transition-colors duration-150 ${
              activeTag === "all"
                ? "bg-[var(--accent-subtle)] text-[var(--accent)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
            }`}
          >
            {dict.allTags}
          </button>
          {TAG_KEYS.map((tag) => {
            const key = tag.toLowerCase();
            const selected = activeTag === key;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => updateTag(key)}
                aria-pressed={selected}
                className={`px-2.5 py-1 rounded-[var(--radius-sm)] text-xs font-medium transition-colors duration-150 ${
                  selected
                    ? "bg-[var(--accent-subtle)] text-[var(--accent)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                }`}
              >
                {getTagLabel(tag)}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-[var(--text-muted)] tabular pt-1 shrink-0">
          {visibleCount}
        </span>
      </div>

      {/* Empty state for invalid or unmatched URL filter */}
      {filteredPosts.length === 0 ? (
        <div className="py-12">
          <p className="text-base font-medium text-[var(--text-primary)] mb-2">
            {dict.noMatchingPosts}
          </p>
          <p className="text-sm text-[var(--text-secondary)] mb-4">
            {dict.noMatchingDetail.replace("{tag}", activeTag)}
          </p>
          <button
            type="button"
            onClick={() => updateTag("all")}
            className="btn-secondary"
          >
            {dict.clearFilter}
          </button>
        </div>
      ) : (
        <div>
          {/* Column headers */}
          <div className="hidden sm:grid grid-cols-[minmax(0,1fr)_6.5rem_6.25rem] gap-x-4 py-2 text-xs font-medium text-[var(--text-muted)] border-b border-[var(--border)]">
            <span>{dict.tableTitle}</span>
            <span>{dict.tableTag}</span>
            <span className="text-right">{dict.tableDate}</span>
          </div>

          <div className="space-y-10 mt-6">
            {years.map((year) => (
              <section key={year} aria-label={year}>
                <h2 className="font-mono text-sm font-semibold text-[var(--text-muted)] tabular mb-2">
                  {year}
                </h2>
                <div className="divide-y divide-[var(--border)]">
                  {grouped[year].map((post) => (
                    <PostRow
                      key={post.url}
                      post={post}
                      tagLabel={getTagLabel(post.tag)}
                      showSummary={activeTag !== "all"}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
