// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import { rehypeTableWrap } from "./src/lib/rehype-table-wrap.mjs";
import { rehypeHeadingAnchors } from "./src/lib/rehype-heading-anchors.mjs";
import { rehypePlaceholders } from "./src/lib/rehype-placeholders.mjs";

export default defineConfig({
  // Public address of the site. On GitHub the deploy workflow passes the real
  // `--site` and `--base` from your Pages settings, so these values only matter
  // for local builds. Every internal link goes through `withBase()` in
  // src/lib/paths.ts, so the site works at a domain root or under a sub-path.
  site: "https://mz7x.github.io",
  base: "/",

  markdown: {
    // Classic remark/rehype pipeline (GitHub-flavoured Markdown, footnotes,
    // smart quotes) plus three small plugins in src/lib/.
    processor: unified({
      rehypePlugins: [rehypeTableWrap, rehypeHeadingAnchors, rehypePlaceholders],
    }),
    // Same code themes as the digital garden: light colours inline, dark ones
    // exposed as --shiki-dark and picked up by the dark theme in global.css.
    shikiConfig: {
      themes: { light: "vitesse-light", dark: "vitesse-dark" },
      transformers: [
        {
          // Put the fence language on <pre> so CSS can label each code block.
          pre(node) {
            const lang = this.options.lang;
            if (lang && lang !== "text" && lang !== "plaintext") {
              node.properties["data-language"] = lang;
            }
          },
        },
      ],
    },
  },
});
