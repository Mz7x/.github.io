# Steve Nguyen (QN) · research site

Source for my research website: essays, projects, publications, CV and
contact. The layout follows a classic academic homepage (profile sidebar,
banner, a page per section); the look comes from my
[digital garden](https://garden.mz7x.com): same palette, fonts, cards and
butterfly. Built with [Astro](https://astro.build) and published by GitHub Pages.

## Write a new essay

```powershell
npm run new essay "Why agents need provenance"
```

This creates `src/content/essays/why-agents-need-provenance.md` with today's
date and `draft: true`. Then:

1. Run `npm run dev` and open http://localhost:4321/essays/. Drafts show up
   locally, marked **Draft**, and never appear on the live site.
2. Write in Markdown. Fill in `summary` (one or two sentences, used in lists and RSS).
3. When it's ready, set `draft: false`, commit and push. The site rebuilds in
   about a minute.

**Essays with figures:** add `-- --folder` to get
`src/content/essays/<slug>/index.md`, and put images in that folder:

```powershell
npm run new essay "GraphRAG under attack" -- --folder
```

```markdown
![What the figure shows](./figure.png)
```

`src/content/essays/example-essay/` shows every feature (figures, code,
tables, footnotes, a cover image). It's a draft, so it's only visible locally.
Delete it whenever you like.

### Essay frontmatter

| Field | Required | Notes |
|---|---|---|
| `title` | yes | |
| `summary` | yes | Up to 320 characters. Shown in lists, RSS and search results. |
| `published` | yes | `2026-12-11`. Essays are listed newest first. |
| `updated` | no | Set when you revise meaningfully. Shown under the title. |
| `tags` | no | `["llm-agents", "security"]` |
| `cover` | no | Image next to the Markdown file, e.g. `./cover.jpg`. Becomes the list thumbnail too. |
| `coverAlt` | no | Describes the cover for screen readers. |
| `featured` | no | `true` puts it first on the home page. |
| `draft` | no | `true` keeps it off the live site. |

A missing required field or a bad date stops the build with a clear error, so
a broken essay never goes live. Without a cover, each item gets its own
generated constellation thumbnail.

Every essay page gets a reading time, heading anchors, footnotes (`[^1]`), a
"Cite this essay" box (APA and BibTeX), and "Keep reading" suggestions based
on shared tags. Essays are also in the RSS feed at `/rss.xml`.

## Add a project

```powershell
npm run new project "GraphRAG evaluation harness"
```

Same flow as essays. Extra fields: `status` (`active`, `shipped`, `paused`,
`archived`), `started` (a date), and `links`, a list of buttons:

```yaml
links:
  - { label: "Code", url: "https://github.com/Mz7x/repo" }
  - { label: "Paper", url: "/papers/my-paper.pdf" }
```

## Add a publication

Publications are one list in `src/content/publications.yaml`. Copy the
commented example at the top of the file. Your name is bolded in author lists
automatically (spellings are in `CITATION` in `src/site.config.ts`). Put PDFs
in `public/papers/` and link them as `/papers/name.pdf`.

While the list is empty the build prints a harmless "collection is empty"
warning; it goes away with the first entry.

## Change the rest

| To change… | Edit |
|---|---|
| Name, role, affiliation, photo, sidebar links, nav, research interests, banner | `src/site.config.ts` |
| The "About me" text on the home page | `src/content/pages/about.md` |
| The CV page | `src/content/pages/cv.md`. Add `public/cv.pdf` and the page offers it for download and shows it inline. |
| Your photo | Put a square image at `public/avatar.jpg`, set `avatar: "/avatar.jpg"` |
| Banner | Leave `BANNER.image` empty for the generated constellation, or use a wide photo in `public/` |
| Colours, fonts, spacing | Tokens at the top of `src/styles/global.css` (same names as the garden) |

**Placeholders:** in Markdown, start a paragraph or list item with
`[Placeholder]` and it is highlighted on the page, so filler is easy to spot.

## Where things live

```
src/
  site.config.ts       ← identity, links, nav, interests (start here)
  content/
    essays/            ← one .md per essay (or a folder with images)
    projects/          ← one .md per project
    publications.yaml  ← list of papers and talks
    pages/             ← about.md (home page text), cv.md
  pages/               ← routes: /, /essays/, /projects/, /publications/, /cv/, /contact/
  components/          ← header, banner, sidebar, list rows, icons
  layouts/Base.astro   ← the page frame every page shares
  styles/global.css    ← design tokens and all styles
templates/             ← what `npm run new` copies
scripts/new.mjs        ← the `npm run new` helper
```

## Run it locally

Needs Node 22.12 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

`npm run build` writes the finished site to `dist/`, and `npm run preview`
serves that build.

## Publishing

`.github/workflows/deploy.yml` builds and publishes the site on every push to
`main`. It reads the site's address from the repository's Pages settings, so
it works at a domain root, under a sub-path or on a custom domain.

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source:
GitHub Actions**.
