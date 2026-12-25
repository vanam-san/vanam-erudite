export const SITE = {
  title: "vanam-erudite",
  description:
    "A free, open-source Astro template for a developer portfolio, blog, and photo gallery.",
  locale: "en-US",
  dir: "ltr",
  defaultPageImage: "/static/opengraph-image.png",
  defaultPostImage: "/static/opengraph-image.png",
} as const

// Footer credit: "made by <name>". Change it to your own name and site, or set
// `show` to false to remove it.
export const CREDIT = {
  show: true,
  name: "vanam-san",
  url: "https://vanam.dev",
}

// Template promotion for the demo site. Set `showcase: false` for your own
// portfolio: the homepage heading becomes `HERO.name`, and the template
// copy, structured data, and llms.txt section are removed.
export const TEMPLATE: {
  showcase: boolean
  title: string
  description: string
  keywords: string[]
  repository: string
} = {
  showcase: true,
  title: "Astro Portfolio Template for Developers",
  description:
    "Free, open-source Astro portfolio template for developers. Includes a Markdown blog, projects, photo gallery, full-text search, and six color palettes.",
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
  portrait: "/static/avatar.svg",
  // Read out by screen readers. Once you add your photo, say what it shows.
  portraitAlt: "Profile photo placeholder",
} as const

// Up to four figures for the homepage row. Use numbers you can support, or
// leave the list empty to remove the row.
export const FIGURES: { value: string; unit?: string; label: string }[] = [
  { value: "6", label: "Color palettes, three dark and three light" },
  { value: "8", label: "Steps to customize, from site identity to content" },
  {
    value: "2",
    label: "Optional integrations: Umami analytics, Giscus comments",
  },
  { value: "0", label: "Accounts or API keys needed for search" },
]

// The contact page opens the visitor's own email app. `topics` fill in the
// subject line, and `links` sit beside the email button. While
// `TEMPLATE.showcase` is on, messages go to the repository's issues instead.
export const CONTACT = {
  email: "your@email.com",
  topics: [
    "A question about the template",
    "A bug or a broken page",
    "A feature idea",
    "A question about a post",
    "Working together",
    "Something else",
  ],
  links: [
    { href: "https://github.com/vanam-san", label: "GitHub" },
    { href: "https://vanam.dev", label: "vanam.dev" },
  ],
}

// Statements on the legal page that only you can make. Both are left out until
// you set them.
export const LEGAL = {
  // Whose laws apply, such as "Ireland".
  jurisdiction: "",
  // Lets anyone republish most of your content, even commercially.
  freeReuse: false,
}

// Every page address ends with a slash. The gallery link is hidden while there
// are no galleries.
export const NAVIGATION = [
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/projects/", label: "Projects" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
]

// Secondary pages: linked from the footer and the search palette only.
export const SECONDARY_NAVIGATION = [
  { href: "/playground/", label: "Playground" },
  { href: "/tags/", label: "Tags" },
  { href: "/authors/", label: "Authors" },
  { href: "/legal/", label: "Legal" },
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
