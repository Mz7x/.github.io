export function formatDate(date: Date, style: "long" | "short" = "long"): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: style === "long" ? "long" : "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Minutes to read, from the raw Markdown body (about 220 words a minute). */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, " ") // code blocks read differently; skip them
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`~\[\]()!-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
