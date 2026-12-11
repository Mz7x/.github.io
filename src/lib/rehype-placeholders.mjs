import { visit } from "unist-util-visit";

const MARK = "[Placeholder]";
const BLOCKS = new Set(["p", "li"]);

/** First text value inside a node, skipping empty whitespace nodes. */
function firstText(node) {
  for (const child of node.children ?? []) {
    if (child.type === "text") {
      if (child.value.trim()) return child.value;
      continue;
    }
    if (child.type === "element") return firstText(child);
  }
  return "";
}

/**
 * Any paragraph or list item in Markdown that starts with "[Placeholder]" gets
 * the `placeholder` class, so filler text is highlighted on the page and easy
 * to spot and replace. Styling lives in src/styles/global.css (.placeholder).
 */
export function rehypePlaceholders() {
  return (tree) => {
    visit(tree, "element", (node) => {
      if (!BLOCKS.has(node.tagName)) return;
      if (!firstText(node).trimStart().startsWith(MARK)) return;
      node.properties = node.properties || {};
      const cls = node.properties.className;
      node.properties.className = [...(Array.isArray(cls) ? cls : cls ? [cls] : []), "placeholder"];
    });
  };
}
