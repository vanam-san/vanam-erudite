import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { satteri } from "@astrojs/markdown-satteri"
import {
  blockExpressiveCode,
  inlineExpressiveCode,
} from "./src/lib/expressive-code"
import { temmlMath } from "./src/lib/math"
import { calloutDirective } from "./src/lib/callout"
import { externalLinks } from "./src/lib/external-links"
import { headingNamespace } from "./src/lib/heading-namespace"
import { headingAnchors } from "./src/lib/heading-anchors"
import { lastModified } from "./src/lib/lastmod"

const lastmod = lastModified()

export default defineConfig({
  site: "https://vanam-erudite2.vercel.app",
  // One address per page. `vercel.json` redirects the form without the slash.
  trailingSlash: "always",
  compressHTML: true,
  prefetch: { prefetchAll: true },
  // Pages for hosts without redirect rules. `vercel.json` repeats these as
  // permanent redirects.
  redirects: {
    "/blog/test-blog": "/blog/post-series/",
    "/blog/test-blog/subpost": "/blog/post-series/subpost/",
    "/blog/test-blog/callouts": "/blog/post-series/callouts/",
  },
  integrations: [
    sitemap({
      // Series parts point to their first post, and thin pages stay out of
      // the index, so neither belongs in the sitemap.
      filter: (page) =>
        !/\/blog\/[^/]+\/[^/]+\/$/.test(page) &&
        !/\/(authors|tags)\//.test(page) &&
        // An empty gallery has no dated entry.
        (!page.endsWith("/gallery/") || lastmod.has("/gallery/")),
      serialize: (item) => {
        const date = lastmod.get(new URL(item.url).pathname)
        return date ? { ...item, lastmod: date } : item
      },
    }),
  ],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true, math: true },
      mdastPlugins: [calloutDirective, inlineExpressiveCode, temmlMath],
      hastPlugins: [
        externalLinks,
        blockExpressiveCode,
        headingNamespace,
        headingAnchors,
      ],
    }),
  },
})
