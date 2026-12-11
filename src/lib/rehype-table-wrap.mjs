import { visit } from "unist-util-visit";

/**
 * Wrap every markdown table in a `<div class="table-wrap">` so a wide table can
 * scroll horizontally on narrow screens WITHOUT the table itself using
 * `display: block` — which silently strips its table role from assistive tech
 * (Safari/VoiceOver especially). The wrapper owns the overflow; the table keeps
 * its native semantics. Companion CSS lives in styles/global.css (.table-wrap).
 */
export function rehypeTableWrap() {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName !== "table" || !parent || index === null) return;
      // Already wrapped (idempotent across re-runs / nested visits).
      const cls = parent.type === "element" ? parent.properties?.className : undefined;
      if (Array.isArray(cls) && cls.includes("table-wrap")) return;
      parent.children[index] = {
        type: "element",
        tagName: "div",
        properties: { className: ["table-wrap"] },
        children: [node],
      };
    });
  };
}
