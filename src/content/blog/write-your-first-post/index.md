---
title: "How to Write a Markdown Blog Post in Astro"
description: "Create your first Astro blog post in Markdown: folder structure, frontmatter, code blocks, callouts, math, and what to check before you publish it."
date: 2026-12-23
authors: ['vanam']
tags: ['guide', 'markdown', 'setup']
---

Posts are Markdown files. Create a folder, add an `index.md`, and the blog, the tags, the feed, and the search index pick it up on the next build.

## Create the file

Each post gets its own folder in `src/content/blog/`, so its images can sit next to the text:

```text
src/content/blog/
  my-first-post/
    index.md
    cover.jpg
```

The folder name becomes the address. This one is published at `/blog/my-first-post`.

## Fill in the frontmatter

```yaml
title: "How to Write a Markdown Blog Post in Astro"
description: "Create your first Astro blog post in Markdown: folder structure, frontmatter, code blocks, callouts, math, and what to check before you publish it."
date: 2026-01-01
authors: ['your-author-id']
tags: ['notes']
draft: true
```

Write the description for someone who sees only that line in a search result. While `draft` is `true`, the post stays out of every list and out of the feed.

## Add code

Start a fenced block with its language name to get syntax highlighting. Wide lines scroll inside the block, so they never push the page sideways.

## Add a callout

:::tip[Keep callouts rare]
One callout on a page gets read. Five get skipped.
:::

There are five kinds: `note`, `tip`, `warning`, `caution`, and `important`.

## Add math

Write inline math between single dollar signs and display math between double ones. It is rendered during the build, so readers don't download a math library.

## Publish

Remove the `draft` line, then run a production build. To mark a later revision, add an `updated` date. It appears beside the original date and is passed on to search engines.
