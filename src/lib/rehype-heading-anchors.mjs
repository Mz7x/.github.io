import { visit } from "unist-util-visit";

const ANCHORED = new Set(["h2", "h3", "h4"]);

/** Flatten a heading's text (before the anchor is appended). */
function textOf(node) {
  let out = "";
  visit(node, "text", (t) => {
    out += t.value;
  });
  return out;
}

/** GitHub-style slug: lowercase, drop punctuation, spaces → hyphens. */
function slugify(text) {
  return (
    text
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N} \-]/gu, "")
      .replace(/\s+/g, "-") || "section"
  );
}

/**
 * Append a quiet "#" self-link to each in-prose heading, so any section can be
 * linked to.
 *
 * Astro injects heading ids *after* user rehype plugins, so this can't rely on
 * an id already being there — it assigns its own (deterministic, deduped) id and
 * points the anchor at it. Astro's later pass preserves an existing id, so the
 * two agree. The link is decorative (aria-hidden, out of tab order); the heading
 * text is the real target. Styling lives in styles/global.css (.heading-anchor).
 */
export function rehypeHeadingAnchors() {
  return (tree) => {
    const used = new Set();
    visit(tree, "element", (node) => {
      if (!ANCHORED.has(node.tagName)) return;
      node.properties = node.properties || {};

      let id = node.properties.id ? String(node.properties.id) : slugify(textOf(node));
      let unique = id;
      let n = 1;
      while (used.has(unique)) unique = `${id}-${n++}`;
      id = unique;
      used.add(id);
      node.properties.id = id;

      node.children.push({
        type: "element",
        tagName: "a",
        properties: {
          className: ["heading-anchor"],
          href: `#${id}`,
          ariaHidden: "true",
          tabIndex: -1,
        },
        children: [{ type: "text", value: "#" }],
      });
    });
  };
}
