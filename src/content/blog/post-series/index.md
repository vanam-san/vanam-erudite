---
title: "How to Create a Multi-Part Blog Series in Astro"
description: "A working example of a blog series in Astro: how to store the parts, set their order, and share one page and one index without duplicate content."
date: 2025-05-21
authors: ['vanam']
tags: ['guide', 'markdown']
---

This post is the first part of a small series. Use a series when a topic is too long for one article but the parts belong together.

## How it is stored

A series is a normal post folder with extra Markdown files beside `index.md`. Each extra file becomes a part:

```text
post-series/
  index.md
  subpost.md
  callouts.md
```

## How the order is set

Give each part an `order` number in its frontmatter. Parts without a number come last, sorted by date.

## How it reads

All the parts appear on one page, one after another, and the index lists every section. Each part also has its own address, so you can link straight to it. Search engines are pointed at the main post, which stops the parts from competing with it.

## When not to use one

If a part makes sense on its own, publish it as a separate post and give both the same tag. Related posts will then link them for you.
