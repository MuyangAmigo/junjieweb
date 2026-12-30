/**
 * Format post dates consistently as YYYY-MM-DD across all pages and locales.
 */
export function formatDate(date: string): string {
  const trimmed = date.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return trimmed;
  return parsed.toISOString().split("T")[0];
}

/**
 * Strip leading emoji and variation selectors from external post titles.
 */
export function cleanPostTitle(title: string): string {
  return title
    .replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, "")
    .replace(/\s+--\s+/g, " - ")
    .replace(/\s+[—–]\s+/g, " - ")
    .trim();
}
