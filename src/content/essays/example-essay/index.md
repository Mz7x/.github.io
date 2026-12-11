---
title: "Example essay: what you can write here"
summary: "A sample that shows every formatting feature an essay can use: headings, figures, code, tables, quotes and footnotes. It is a draft, so it only appears while you run the site locally."
published: 2026-12-11
tags: ["meta", "example"]
cover: ./figure.svg
coverAlt: "A small diagram of an agent querying a knowledge graph"
draft: true
---

This essay is a template you can read. It is marked `draft: true`, so it shows up when you run `npm run dev` and never on the live site. Delete the folder whenever you like.

## Headings make sections

Use `##` for sections and `###` for subsections. Each heading gets a link anchor, so you can share a link straight to a section.

### Lists

- Bulleted lists get small moss dots.
- **Bold** and *italic* work as usual.
- Links look [like this](https://garden.mz7x.com).

1. Numbered lists
2. keep their numbers.

## Figures

Put images next to the essay (this essay is a folder with an `index.md` and a `figure.svg`) and link them with a relative path. They are optimised at build time.

![A small diagram of an agent querying a knowledge graph](./figure.svg)

## Code

```python
def hits_at_k(ranked, relevant, k=10):
    """Share of queries with a relevant answer in the top k."""
    return sum(any(r in relevant[q] for r in ranked[q][:k]) for q in ranked) / len(ranked)
```

Inline code such as `SELECT ?s WHERE { ?s a :Agent }` works too.

## Tables

| Setting       | Retrieval   | Answer accuracy |
| ------------- | ----------- | --------------- |
| Plain RAG     | text chunks | example value   |
| GraphRAG      | subgraphs   | example value   |

## Quotes and footnotes

> A quotation sits in a quiet column with a moss rule on the left.

Footnotes are written like this[^1] and collected at the bottom of the page automatically.[^2]

[^1]: The footnote text goes at the end of the Markdown file.
[^2]: You can cite papers here, with links.
