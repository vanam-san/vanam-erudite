# vanam-erudite

A free, open-source Astro theme and portfolio template for developers. Build a personal website with a blog, project showcase, photo gallery, full-text search, and six color palettes. Built with [Astro](https://astro.build/) and based on the [astro-erudite](https://github.com/jktrn/astro-erudite) theme.

See the [repository documentation](doc/README.md) for the architecture, dependency versions, commit history, and release log.

![Homepage in the Night Ledger palette](.github/screenshots/home.webp)

| Blog post | Gallery |
| --------- | ------- |
| ![A blog post with its index beside the text](.github/screenshots/post.webp) | ![Gallery page with one large cover and one beside it](.github/screenshots/gallery.webp) |

![Projects page in the light Blueprint palette](.github/screenshots/projects-light.webp)

## Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 22.12 or newer
- The search index is built with [Pagefind](https://pagefind.app/) during `bun run build` — no account or API key needed. (Install with Bun: `bun.lock` is the only lockfile.)

## Quick Start

```bash
git clone https://github.com/vanam-san/vanam-erudite.git
cd vanam-erudite
bun install
bun run dev
```

Visit `http://localhost:4321`. Search (⌘K) falls back to a title index in dev; full-text search works in production builds where Pagefind has indexed `dist/`.

---

## Customize in 8 Steps

### 1. Site identity — `src/consts.ts`

```ts
export const SITE = {
  title: "Your Site",
  description: "A personal blog and portfolio built with Astro.",
  locale: "en-US",
  dir: "ltr",
  defaultPageImage: "/static/opengraph-image.png",
  defaultPostImage: "/static/opengraph-image.png",
} as const

export const HERO = {
  name: "Your Name",
  title: "Your Title",
  bio: "A short bio about yourself.",
  portrait: "/static/you.jpg",
  portraitAlt: "What your photo shows",
} as const

export const CREDIT = { show: true, name: "Your Name", url: "https://example.com" }

export const FIGURES = [
  { value: "12", unit: "+", label: "A number you can support" },
]

export const CONTACT = {
  email: "your@email.com",
  topics: ["A question", "Working together"],
  links: [{ href: "https://github.com/yourusername", label: "GitHub" }],
}

export const NAVIGATION = [
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/projects/", label: "Projects" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
]
```

- **`TEMPLATE.showcase`**: set it to `false` for your own site. The homepage then introduces you with `HERO`, and the template's promotion, structured data, and `llms.txt` section are removed.
- **`CREDIT`**: the "made by" line in the footer. Change the name and link, or set `show` to `false`.
- **`FIGURES`**: up to four numbers on the homepage. An empty list removes the row.
- **`CONTACT`**: the address, subject topics, and links on the contact page. The page opens the visitor's email app, so no message passes through the site. While `showcase` is on, it opens a GitHub issue instead.
- **`LEGAL`**: two optional statements on the legal page. Both are off until you set them.
- **`NAVIGATION`**: the header menu. `SECONDARY_NAVIGATION` pages appear in the footer and in search.

Write page addresses with a slash at the end. Set `site:` in `astro.config.ts` to your production domain too: canonical URLs, the sitemap, the feed, and social cards depend on it.

### 2. Images — `public/static/`

- `avatar.svg`: the portrait placeholder. Add your own photo, then set `HERO.portrait` and `HERO.portraitAlt` for the homepage and the About page, and `avatar` in your author file
- `opengraph-image.png`: the card shown when a page is shared (1200 by 630 pixels)
- Favicons and `site.webmanifest` are in `public/`

### 3. Authors — `src/content/authors/`

One file per author (id = filename). Referenced from posts via `authors: ['id']`:

```yaml
---
name: 'Your Name'
avatar: '/static/you.jpg'
bio: 'Your bio'
mail: 'your@email.com'
socials:
  github: 'https://github.com/you'
---
```

### 4. Blog posts — `src/content/blog/`

Create a folder per post with an `index.md` (co-locate images next to it). Nested `subpost.md` files become series parts:

```yaml
---
title: 'Your Post Title'
description: 'A brief description'
date: 2026-01-01
updated: 2026-02-01 # optional, shown beside the date and sent to search engines
authors: ['author-id']
tags: ['tag1', 'tag2']
image: './cover.png' # optional
pinned: false # optional, listed under "Start here" on /blog/
draft: false # optional
---

Your content here.
```

Markdown supports callouts (`:::note` / `tip` / `warning` / `caution` / `important`), math, and collapsible/annotated code blocks.

### 5. Galleries — `src/content/gallery/`

Folder per gallery with images and an `index.md`:

```yaml
---
title: 'Gallery Title'
seoTitle: 'A longer title for search results' # optional
description: 'Description'
date: 2026-01-01
cover: './photo1.jpg'
photos:
  - src: './photo1.jpg'
    alt: 'What the photo shows'
    caption: 'Optional caption'
  - './photo2.jpg' # works too, but has no description
---

Optional gallery description.
```

The gallery page arranges itself for any number of galleries: one large cover with up to three beside it, then full rows. With no galleries, the page leaves the menu and the sitemap. The three newest also appear on the homepage.

The site publishes resized copies of your photos, without the location, camera, and author details stored in the files.

### 6. Projects — `src/content/projects/`

One markdown file per project (`link` is required):

```yaml
---
name: 'Project Name'
description: 'Description'
link: 'https://github.com/you/project'
results: # optional, up to three
  - 'One result you can measure'
tags: ['TypeScript', 'React']
startDate: 2024-01-01
endDate: 2024-06-01 # optional
---
```

The 3 most recent (by `startDate`) appear on the homepage projects section.

### 7. Sample text — pages and content

- `src/pages/about.astro`: your story, what you're doing now, what you do, and how you work. This text is in the page itself.
- `src/pages/legal.astro`: read every statement and keep only what is true for your site. Update the effective date. `LEGAL` in `src/consts.ts` adds two optional statements: whose laws apply, and permission to reuse your content.
- `src/content/`: turning off `showcase` leaves the sample posts, projects, galleries, and authors in place. Delete the ones you don't need. Every post needs an author file that exists.
- `src/pages/playground.astro`: optional. To remove it, delete the file and its line in `SECONDARY_NAVIGATION`.

### 8. Optional services — `.env`

All optional; copy from `.env.example`. The site works fully without them:

```env
UMAMI_WEBSITE_ID=
UMAMI_HOST=cloud.umami.is
GISCUS_REPO=
GISCUS_REPO_ID=
GISCUS_CATEGORY=Comments
GISCUS_CATEGORY_ID=
GOOGLE_SITE_VERIFICATION=
BING_SITE_VERIFICATION=
```

- **Umami** — cookieless analytics; script only loads when the website ID is set.
- **Giscus** — GitHub Discussions comments on posts; needs repo + category IDs from [giscus.app](https://giscus.app).
- **Search engine verification** — the `content` value of the HTML tag that [Google Search Console](https://search.google.com/search-console) or [Bing Webmaster Tools](https://www.bing.com/webmasters) gives you. Verify the site, then submit `/sitemap-index.xml`.

---

## What's Included

- **Panels design**: a 12-column grid of bordered panels that becomes one column below 860 pixels
- **Six palettes**: three dark and three light, applied before the page paints
- **3D models**: one slow object in each page heading, with a pause button. Loops load after the page, and never when the visitor asks for less motion or less data
- **Search** (`⌘K`, `Ctrl+K` or `/`): full-text [Pagefind](https://pagefind.app/) search in production, titles only in development
- **Keyboard shortcuts**: press `?` for the list
- **Galleries**: captions, a full-screen viewer, and keyboard controls
- **Series**: posts in several parts that share one page and one index
- **Tags**: shared by posts, projects, and galleries
- **Search engine basics**: unique titles and descriptions, structured data, a sitemap with real dates, RSS, `llms.txt`, and a check of the finished site
- **Privacy**: no cookies, and fonts served from your own site. The currency card in the playground contacts an outside service only when its button is pressed
- **Giscus and Umami**: optional, and absent until you configure them

## Palettes

| Palette | Mode | Accent |
| ------- | ---- | ------ |
| Night Ledger (default) | dark | `#e5a440` |
| Carbon Copy | dark | `#74aefc` |
| Verdigris | dark | `#7cd3b1` |
| Ledger Paper | light | `#a83f26` |
| Blueprint | light | `#2c5b86` |
| Manila | light | `#74501a` |

The choice is stored in the browser under `theme-palette`. Giscus comments and code blocks follow the palette's mode.

### Adding a palette

1. Add an entry to `PALETTES` in `src/lib/themes.ts`.
2. Add a matching `:root[data-palette="<id>"]` block in `src/styles/themes.css`. Give muted text a contrast of at least 4.5 to 1.

The first entry in `PALETTES` is the default. To change it, move another palette to the top.

## Commands

| Command               | Description                                    |
| --------------------- | ---------------------------------------------- |
| `bun run dev`         | Start development server                       |
| `bun run build`       | Typecheck, build, and index for search         |
| `bun run preview`     | Preview production build                       |
| `bun run format`      | Format code with Biome                         |
| `bun run format:check`| Check formatting without writing               |
| `bun run check:seo`   | Check the finished site in `dist/`              |

`bun run build` runs `astro check && astro build && pagefind --site dist`. The `/pagefind` bundle is generated into `dist/` — any static host serves it, nothing extra to deploy.

`bun run check:seo` reads the built pages. It fails on missing or repeated titles and descriptions, broken links, skipped headings, and images without descriptions. It warns about descriptions outside 110 to 160 characters, and while sample text or the demo domain is still there.

## Deployment

```bash
bun run build
```

Deploy `dist/` to Vercel, Netlify, Cloudflare Pages, or any static host. Set this first:

- `site:` in `astro.config.ts` → your production domain (canonicals/sitemap/RSS depend on it).

Page addresses end with a slash. `vercel.json` redirects the other form and any moved pages. On another host, set the same rules there.

## Troubleshooting

| Symptom | Cause / fix |
| ------- | ----------- |
| `pagefind: command not found` on build | Dependencies not installed with Bun — run `bun install --frozen-lockfile` |
| Search shows only titles in dev | Expected — full-text index exists only in `dist/` after build |
| Port already in use | `bun run dev -- --port 4322` |

---

## Credits

- [astro-erudite](https://github.com/jktrn/astro-erudite) by [@jktrn](https://github.com/jktrn) — base theme
- [merox.dev](https://github.com/meroxdotdev) by Robert Melcher — design inspiration
- [Frontend Design](https://agenticskills.io/skills/frontend-design) — frontend design patterns
- [Theme Factory](https://github.com/anthropics/skills/tree/main/skills/theme-factory) — theme system reference

### Fonts

- [IBM Plex](https://github.com/IBM/plex) by IBM, under the [SIL Open Font License](src/assets/fonts/IBM-Plex-LICENSE.txt)
- [STIX Two Math](https://github.com/stipub/stixfonts), for formulas

---

## License

[MIT](LICENSE)
