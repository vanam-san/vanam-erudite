import { HERO, NAVIGATION, SITE, TEMPLATE } from "@/consts"
import { getGalleries, getPosts } from "@/lib/content"
import type { APIRoute } from "astro"

// llms.txt (https://llmstxt.org/): a Markdown site summary for language
// models, built from site settings so every deployment lists its own URLs.
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("http://localhost:4321")
  const url = (path: string) => new URL(path, base).href
  const [posts, galleries] = await Promise.all([getPosts(), getGalleries()])

  const lines = [`# ${SITE.title}`, "", `> ${SITE.description}`, ""]

  if (TEMPLATE.showcase) {
    lines.push(
      `${TEMPLATE.title}: ${TEMPLATE.description}`,
      "",
      "## Template",
      "",
      `- [Source code](${TEMPLATE.repository}): MIT-licensed Astro template repository`,
      `- [Setup guide](${url("/blog/setup-guide/")}): Install and customize the template`,
      "",
    )
  }

  lines.push(
    "## Pages",
    "",
    `- [Home](${url("/")}): ${HERO.name}, ${HERO.title}`,
    ...NAVIGATION.map(({ href, label }) => `- [${label}](${url(href)})`),
    "",
  )

  if (posts.length > 0) {
    lines.push(
      "## Blog",
      "",
      ...posts.map(
        ({ id, data }) =>
          `- [${data.title}](${url(`/blog/${id}/`)}): ${data.description}`,
      ),
      "",
    )
  }

  if (galleries.length > 0) {
    lines.push(
      "## Gallery",
      "",
      ...galleries.map(({ id, data }) => {
        const summary = data.description ? `: ${data.description}` : ""
        return `- [${data.title}](${url(`/gallery/${id}/`)})${summary}`
      }),
      "",
    )
  }

  lines.push(
    "## Optional",
    "",
    `- [RSS feed](${url("/rss.xml")}): Blog updates`,
    `- [Sitemap](${url("/sitemap-index.xml")}): Indexed pages`,
    "",
  )

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
