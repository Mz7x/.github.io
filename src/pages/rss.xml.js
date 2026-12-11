import rss from "@astrojs/rss";
import { getEssays } from "../lib/content";
import { withBase } from "../lib/paths";
import { SITE } from "../site.config";

/** RSS feed of essays, so readers can follow new ones. */
export async function GET(context) {
  const essays = (await getEssays()).filter((e) => !e.data.draft);
  return rss({
    title: `${SITE.name} · Essays`,
    description: SITE.description,
    site: context.site,
    items: essays.map((e) => ({
      title: e.data.title,
      description: e.data.summary,
      pubDate: e.data.published,
      categories: e.data.tags,
      link: withBase(`/essays/${e.id}/`),
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
