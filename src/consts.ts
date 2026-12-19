import type { SvgComponent } from "astro/types"
import Email from "@/assets/icons/email.svg"
import GitHub from "@/assets/icons/github.svg"
import RSS from "@/assets/icons/rss.svg"
import Twitter from "@/assets/icons/twitter.svg"

export const SITE = {
  title: "Vanam Erudite",
  description: "An open-source Astro portfolio, blog, and gallery.",
  locale: "en-US",
  dir: "ltr",
  defaultPageImage: "/static/opengraph-image.png",
  defaultPostImage: "/static/1200x630.png",
} as const

// Template promotion for the demo site. Set `showcase: false` for your own
// portfolio: the homepage heading becomes `HERO.name`, and the template
// copy, structured data, and llms.txt section are removed.
export const TEMPLATE = {
  showcase: true,
  title: "Astro Portfolio Template for Developers",
  description:
    "Free, open-source Astro portfolio template and theme for developers: a personal website with blog, projects, photo gallery, search, and eight color themes.",
  keywords: [
    "Astro template",
    "Astro theme",
    "Astro portfolio template",
    "developer portfolio",
    "portfolio website template",
    "personal blog template",
    "open source",
  ],
  repository: "https://github.com/vanam-san/vanam-erudite",
}

// Optional search engine ownership verification (Google Search Console,
// Bing Webmaster Tools). Leave empty to omit the meta tags.
export const SITE_VERIFICATION = {
  google: import.meta.env.GOOGLE_SITE_VERIFICATION || "",
  bing: import.meta.env.BING_SITE_VERIFICATION || "",
}

export const HERO = {
  name: "Your Name",
  title: "Your Title",
  bio: "A short bio about yourself. Tell visitors what you do and what you're passionate about.",
} as const

export const NAVIGATION = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
]

// Secondary pages: linked from the footer and the search palette only.
export const SECONDARY_NAVIGATION = [
  { href: "/playground", label: "Playground" },
  { href: "/authors", label: "Authors" },
  { href: "/tags", label: "Tags" },
  { href: "/legal", label: "Legal" },
]

export const SOCIALS: { href: string; label: string; icon: SvgComponent }[] = [
  { href: "https://github.com/yourusername", label: "GitHub", icon: GitHub },
  { href: "https://twitter.com/yourusername", label: "Twitter", icon: Twitter },
  { href: "mailto:your@email.com", label: "Email", icon: Email },
  { href: "/rss.xml", label: "RSS", icon: RSS },
]

export const UMAMI = {
  websiteId: import.meta.env.UMAMI_WEBSITE_ID || "",
  host: import.meta.env.UMAMI_HOST || "cloud.umami.is",
}

export const GISCUS = {
  repo: import.meta.env.GISCUS_REPO || "",
  repoId: import.meta.env.GISCUS_REPO_ID || "",
  category: import.meta.env.GISCUS_CATEGORY || "Comments",
  categoryId: import.meta.env.GISCUS_CATEGORY_ID || "",
}
