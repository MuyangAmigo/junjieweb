import Link from "next/link";

export const metadata = {
  title: "404: Page not found",
};

export default function NotFound() {
  return (
    <main className="page-container min-h-screen flex flex-col justify-center py-20">
      <p className="type-meta-mono text-[var(--text-muted)] mb-2">
        404
      </p>
      <h1 className="type-h1 text-[var(--text-primary)] mb-3">
        Page not found
      </h1>
      <p className="type-body text-[var(--text-secondary)] max-w-[52ch] mb-6">
        This URL does not match any page on this site. Check the address or return to the home page.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/en" className="btn-primary">
          Return to home
        </Link>
        <Link href="/en/posts" className="btn-secondary">
          Browse posts
        </Link>
      </div>
    </main>
  );
}
