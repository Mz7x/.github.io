#!/usr/bin/env node
/**
 * Start a new essay or project from a template.
 *
 *   npm run new essay "Why agents need provenance"
 *   npm run new project "GraphRAG evaluation harness"
 *   npm run new essay "Title with figures" -- --folder
 *
 * Creates src/content/<kind>s/<slug>.md (or <slug>/index.md with --folder, for
 * essays with images next to them) with today's date and `draft: true`, then
 * prints the path. Drafts show in `npm run dev` and stay off the live site
 * until you set `draft: false`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const folder = args.includes("--folder");
const [kind, ...words] = args.filter((a) => a !== "--folder");
const title = words.join(" ").trim();

const KINDS = { essay: "essays", project: "projects" };
if (!KINDS[kind] || !title) {
  console.error('Usage: npm run new essay "Title"   or   npm run new project "Title"   (add -- --folder for a folder)');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 80);

const dir = join(root, "src", "content", KINDS[kind]);
const target = folder ? join(dir, slug, "index.md") : join(dir, `${slug}.md`);
const clash = [join(dir, `${slug}.md`), join(dir, slug, "index.md")].find(existsSync);
if (clash) {
  console.error(`Already exists: ${relative(root, clash)}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const body = readFileSync(join(root, "templates", `${kind}.md`), "utf8")
  .replaceAll("{{title}}", title.replaceAll('"', '\\"'))
  .replaceAll("{{date}}", today);

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, body);
console.log(`Created ${relative(root, target)}`);
console.log(`Preview it with: npm run dev  →  /${KINDS[kind]}/${slug}/`);
