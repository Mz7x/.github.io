import { getCollection, type CollectionEntry } from "astro:content";

export type Essay = CollectionEntry<"essays">;
export type Project = CollectionEntry<"projects">;
export type Publication = CollectionEntry<"publications">;

/** Drafts are visible while you write (`npm run dev`) and hidden on the live site. */
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

/** Essays, newest first. */
export async function getEssays(): Promise<Essay[]> {
  return (await getCollection("essays", visible)).sort(
    (a, b) => b.data.published.getTime() - a.data.published.getTime(),
  );
}

/** Projects, newest first. */
export async function getProjects(): Promise<Project[]> {
  return (await getCollection("projects", visible)).sort(
    (a, b) => b.data.started.getTime() - a.data.started.getTime(),
  );
}

/** Publications, newest year first (file order within a year). */
export async function getPublications(): Promise<Publication[]> {
  return (await getCollection("publications", visible)).sort((a, b) => b.data.year - a.data.year);
}

/** Featured entries first, then the rest, keeping each group's order. */
export function featuredFirst<T extends { data: { featured: boolean } }>(items: T[]): T[] {
  return [...items.filter((i) => i.data.featured), ...items.filter((i) => !i.data.featured)];
}

/** Other essays to suggest after this one: shared tags first, then recency. */
export function relatedEssays(current: Essay, all: Essay[], limit = 3): Essay[] {
  const tags = new Set(current.data.tags);
  return all
    .filter((e) => e.id !== current.id)
    .map((e, index) => ({ e, index, shared: e.data.tags.filter((t) => tags.has(t)).length }))
    .sort((a, b) => b.shared - a.shared || a.index - b.index)
    .slice(0, limit)
    .map(({ e }) => e);
}
