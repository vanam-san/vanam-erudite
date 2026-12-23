---
title: "Customizing astro-erudite: What I Added to the Base Template"
description: "Every feature added to the astro-erudite blog template: panels, color palettes, photo galleries, full-text search, tags, comments, and analytics."
date: 2026-07-30
updated: 2026-12-23
authors: ['vanam']
tags: ['v2', 'customization']
---

astro-erudite v2 is a minimal, opinionated blogging template. Out of the box it gives you a blog, projects, and an about page. This post covers everything added on top of that foundation.

## Panels

Every page is built from panels on a 12-column grid: a thin border, a small radius, and the same background as the page. Below 860 pixels the panels stack into one column. Each page heading has one slow 3D object with a pause button, and it stays still when your system asks for reduced motion.

## Palettes

There are six palettes, three dark and three light. The choice is saved in the browser and restored before the page paints.

## Galleries

A gallery is a folder of photos with a short Markdown file. The gallery page shows them in three columns, and selecting a photo opens it full screen with keyboard controls.

## Search

Pagefind indexes the finished pages during the build. Press `⌘K` or `/` to search from anywhere. It needs no account and no server.

## Tags across everything

Posts, projects, and galleries share one set of tags. A tag page lists everything filed under it, whatever kind of page it is.

## Optional comments and analytics

[Giscus](https://giscus.app/) adds comments backed by GitHub Discussions. [Umami](https://umami.is/) adds cookieless analytics. Both stay off until you set their environment variables.

## What was removed

The weather widget is gone. It sent each visitor's IP address to an outside service just to show a temperature. Fonts are now served from the site itself for the same reason.
