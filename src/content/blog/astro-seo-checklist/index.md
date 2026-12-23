---
title: "Astro SEO Checklist for Your Portfolio Site"
description: "What this Astro portfolio template handles for search engines, and the eight things only you can do before you launch your own site."
date: 2026-12-23
authors: ['vanam']
tags: ['seo', 'guide', 'astro']
---

A template can produce clean pages. It can't decide what you want to be found for. This checklist separates the two.

## What the template does

- Gives every page one title, one description, and one canonical address
- Writes structured data for the site, posts, breadcrumbs, and galleries
- Builds the sitemap, the RSS feed, `robots.txt`, and `llms.txt`
- Serves static HTML, so the text is there before any script runs
- Resizes photos and loads the ones below the first screen later
- Keeps thin pages, such as single tags, out of the index

## What you do before launch

1. Set your own domain in `astro.config.ts`. Canonical links, the sitemap, and the feed all use it.
2. Replace the site name and description in `src/consts.ts`.
3. Turn off `TEMPLATE.showcase`, or your homepage will describe this template instead of you.
4. Delete the sample posts, projects, and galleries. Copies of the same text on many sites help nobody.
5. Rewrite the About page. For a portfolio, your name and your work are the search terms that matter.
6. Give each post a title that says what it answers, and a description of about 110 to 160 characters.
7. Describe what each photo shows. Skip "Photo 1".
8. Replace the social card image, then verify the site in Google Search Console and submit the sitemap.

## What to do after launch

Link related posts to each other in the text, not only through tags. Update a post when the facts change, and set its `updated` date when you do. Changing the date alone doesn't help.

## What no template can promise

Rankings depend on what you write, who links to it, and what else is out there. Clean markup removes obstacles. It doesn't replace something worth finding.
