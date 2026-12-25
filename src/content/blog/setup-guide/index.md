---
title: 'Setup Guide: Astro Developer Portfolio Template'
description: 'Install this free Astro portfolio template, replace the sample content, and deploy your own developer portfolio, blog, or project showcase.'
date: 2026-07-30
updated: 2026-12-25
authors: ['vanam']
tags: ['setup', 'astro', 'guide']
pinned: true
---

vanam-erudite is an open-source Astro portfolio website template for developers. It comes with a homepage, Markdown blog, project listings, and a photo gallery. This guide walks you through installing the template, replacing the sample content, and preparing your site for deployment.

## Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 22.12 or newer

## Installation

```bash
git clone https://github.com/vanam-san/vanam-erudite.git
cd vanam-erudite
bun install
```

Start the dev server:

```bash
bun run dev
```

Visit `http://localhost:4321`. Press `⌘K` (or `/`) any time to try the search. In development it matches titles only. Production builds get full-text search from a Pagefind index made during the build.

## Configuration

Edit `src/consts.ts` to personalize your site:

```typescript
export const SITE = {
  title: "Your Site",
  description: "Your description.",
  locale: "en-US",
  dir: "ltr",
  defaultPageImage: "/static/opengraph-image.png",
  defaultPostImage: "/static/opengraph-image.png",
}

export const HERO = {
  name: "Your Name",
  title: "Your Title",
  bio: "Short bio about yourself.",
  portrait: "/static/you.jpg",
  portraitAlt: "What your photo shows",
}

export const NAVIGATION = [
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/projects/", label: "Projects" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
]

export const CONTACT = {
  email: "your@email.com",
  topics: ["A question", "Working together"],
  links: [{ href: "https://github.com/yourusername", label: "GitHub" }],
}

export const CREDIT = {
  show: true,
  name: "Your Name",
  url: "https://example.com",
}
```

Set `TEMPLATE.showcase` to `false` in the same file. The homepage then introduces you, using `HERO`, instead of advertising this template. `FIGURES` holds the four numbers on the homepage: use ones you can support, or empty the list to remove the row. `CREDIT` is the "made by" line in the footer.

Keep the slash at the end of every page address. Also set `site:` in `astro.config.ts` to your production domain. Canonical links, the sitemap, and the feed depend on it.

## Images

Replace the placeholders in `public/static/`:

- `avatar.svg`: the portrait placeholder. Add your own photo, then set `HERO.portrait` and `HERO.portraitAlt` for the homepage and the About page, and `avatar` in your author file
- `opengraph-image.png`: the card shown when a page is shared, 1200 by 630 pixels

The favicons are in `public/`. The name in the header comes from `SITE.title`.

## Adding Content

### Blog Posts

Create a folder in `src/content/blog/` with an `index.md`:

```markdown
---
title: 'My Post'
description: 'Post description'
date: 2026-01-01
authors: ['your-author-id']
tags: ['tag1', 'tag2']
draft: false
---

Your content here.
```

### Projects

Create markdown files in `src/content/projects/`:

```markdown
---
name: 'Project Name'
description: 'Description'
link: 'https://github.com/you/project'
results:
  - 'One result you can measure'
tags: ['TypeScript', 'React']
startDate: 2024-01-01
endDate: 2024-06-01
draft: false
---
```

### Galleries

Create a folder in `src/content/gallery/` with images and an `index.md`:

```markdown
---
title: 'Gallery Title'
description: 'Description'
date: 2026-01-01
cover: './cover.jpg'
photos:
  - src: './photo1.jpg'
    alt: 'What the photo shows'
    caption: 'Optional caption'
  - src: './photo2.jpg'
    alt: 'What the photo shows'
draft: false
---
```

A plain path such as `'./photo1.jpg'` works too, but then visitors who can't see the photo get no description. The site publishes resized copies without the location and camera details stored in your files.

The gallery page arranges itself for any number of galleries. With none, it leaves the menu.

### Authors

Create files in `src/content/authors/`:

```markdown
---
name: 'Your Name'
avatar: '/static/you.jpg'
bio: 'Your bio'
socials:
  github: 'https://github.com/you'
---
```

`avatar` accepts a `/static/...` path or a full URL. A local file is better, because an outside address sees every visitor. `mail`, `bio`, and `socials` are optional.

## Replacing the sample text

- `src/pages/about.astro`: your story, what you're doing now, what you do, and how you work. This text is in the page itself.
- `src/pages/legal.astro`: read every statement and keep only what is true for your site. Update the effective date. `LEGAL` in `src/consts.ts` adds two optional statements: whose laws apply, and permission to reuse your content.
- `src/content/`: turning off `showcase` leaves the sample posts, projects, galleries, and authors in place. Delete the ones you don't need. Every post needs an author file that exists.
- `src/pages/playground.astro`: optional. To remove it, delete the file and its line in `SECONDARY_NAVIGATION`.

## Environment Variables

Copy `.env.example` to `.env` and fill in the services you want. All of them are optional, and a service stays off while its values are empty:

- `UMAMI_WEBSITE_ID` (+ `UMAMI_HOST`, defaults to `cloud.umami.is`): Umami analytics
- `GISCUS_REPO`, `GISCUS_REPO_ID`, `GISCUS_CATEGORY`, `GISCUS_CATEGORY_ID`: Giscus comments (values from [giscus.app](https://giscus.app))

## Deployment

Build and deploy to your preferred platform:

```bash
bun run build
```

The output is in `dist/`. Deploy it to Vercel, Netlify, Cloudflare Pages, or any static host. The search index is part of the output, so there is nothing extra to set up.

Then run the site check:

```bash
bun run check:seo
```

It reads the finished pages and reports missing descriptions, broken links, and sample text you haven't replaced yet.
