// Checks the built site in `dist/`. Problems stop with exit code 1. Sample text
// and the demo domain are only warnings, because this template ships with both.
import { existsSync, globSync, readFileSync } from "node:fs"

const dist = "dist"
if (!existsSync(`${dist}/index.html`)) {
  console.error("No build found. Run `bun run build` first.")
  process.exit(1)
}

const problems = []
const warnings = []
const decode = (text = "") =>
  text
    .replaceAll("&quot;", '"')
    .replaceAll("&#34;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&")
const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)(?:="([^"]*)"|='([^']*)'|=([^\s>]+))?/g)].map(
      ([, name, a, b, c]) => [name, decode(a ?? b ?? c ?? "")],
    ),
  )
const tags = (html, name) =>
  [...html.matchAll(new RegExp(`<${name}\\s([^>]*)>`, "g"))].map(([, tag]) =>
    attributes(tag),
  )

const pages = globSync(`${dist}/**/*.html`)
  .map((file) => {
    const path = file.replaceAll("\\", "/").slice(dist.length)
    const html = readFileSync(file, "utf8")
    // Code samples may contain anything, so they are not checked as markup.
    const markup = html
      .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, "")
      .replace(/<pre[\s\S]*?<\/pre>/g, "")
    return { url: path.replace(/index\.html$/, ""), html, markup }
  })
  .filter(({ html }) => !/<meta http-equiv="refresh"/i.test(html))

const home = pages.find(({ url }) => url === "/")
const origin = new URL(
  tags(home.markup, "link").find(({ rel }) => rel === "canonical").href,
).origin
const sitemap = globSync(`${dist}/sitemap-[0-9]*.xml`)
  .map((file) => readFileSync(file, "utf8"))
  .join("")
const listed = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url),
)
const seen = { title: new Map(), description: new Map() }

for (const { url, markup } of pages) {
  const problem = (text) => problems.push(`${url}: ${text}`)
  const meta = tags(markup, "meta")
  const title = decode(/<title>([\s\S]*?)<\/title>/.exec(markup)?.[1])
  const description = meta.find(({ name }) => name === "description")?.content
  const canonicals = tags(markup, "link").filter(
    ({ rel }) => rel === "canonical",
  )
  const canonical = canonicals[0]?.href
  const hidden = meta.some(
    ({ name, content }) => name === "robots" && content.includes("noindex"),
  )
  // False for series parts, which point to their first post. They stay out of the
  // sitemap and may repeat its texts.
  const own = canonical === origin + encodeURI(url)

  // Search listings cut titles off at about 60 characters and descriptions at
  // about 160.
  if (!title) problem("no title")
  else if (title.length > 65) problem(`title has ${title.length} characters`)
  if (!description) problem("no description")
  if (canonicals.length !== 1) problem(`${canonicals.length} canonical links`)
  else if (!canonical.endsWith("/") && url !== "/404.html")
    problem("canonical has no slash at the end")

  if (!hidden && own) {
    if (description && (description.length < 110 || description.length > 160))
      warnings.push(
        `${url}: description has ${description.length} characters, aim for 110 to 160`,
      )
    for (const [kind, text] of Object.entries({ title, description })) {
      const other = seen[kind].get(text)
      if (other) problem(`same ${kind} as ${other}`)
      seen[kind].set(text, url)
    }
    if (!listed.has(canonical)) problem("missing from the sitemap")
    if (!markup.includes("application/ld+json")) problem("no structured data")
  } else if (listed.has(origin + encodeURI(url))) {
    problem("in the sitemap, but not meant for the index")
  }

  const levels = [...markup.matchAll(/<h([1-6])[\s>]/g)].map(([, n]) => +n)
  const first = levels.filter((n) => n === 1).length
  if (first !== 1) problem(`${first} h1 headings`)
  levels.forEach((level, i) => {
    if (i > 0 && level > levels[i - 1] + 1)
      problem(`heading level jumps from h${levels[i - 1]} to h${level}`)
  })

  for (const image of tags(markup, "img")) {
    if (!("alt" in image)) problem(`image without alt: ${image.src}`)
    if (/^(photo|image|img)?[\s_-]*\d*$/i.test(image.alt) && image.alt)
      problem(`empty description: "${image.alt}"`)
    if (/, photo \d+ of \d+$/.test(image.alt))
      warnings.push(`${url}: photo without a description: ${image.alt}`)
  }

  for (const [, json] of markup.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    try {
      JSON.parse(json)
    } catch {
      problem("structured data is not valid JSON")
    }
  }

  const ids = new Set([...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
  for (const { href } of tags(markup, "a")) {
    if (!href || /^(mailto|tel):/.test(href)) continue
    const target = new URL(href, origin + url)
    if (target.origin !== origin) continue
    const path = decodeURI(target.pathname)
    if (path === url && target.hash) {
      if (!ids.has(decodeURIComponent(target.hash.slice(1))))
        problem(`link to a missing section: ${target.hash}`)
    } else if (/\.\w+$/.test(path)) {
      if (!existsSync(dist + path)) problem(`broken link: ${href}`)
    } else if (!path.endsWith("/")) problem(`link without a slash: ${href}`)
    else if (!existsSync(`${dist}${path}index.html`))
      problem(`broken link: ${href}`)
  }
}

for (const file of ["robots.txt", "rss.xml", "llms.txt", "sitemap-index.xml"])
  if (!existsSync(`${dist}/${file}`)) problems.push(`${file} is missing`)

const SAMPLES = [
  ["the demo domain", /vanam-erudite2\.vercel\.app/],
  ["the sample name", /Your Name/],
  ["the placeholder portrait text", /Profile photo placeholder/],
  ["the sample email address", /your@email\.com/],
  ["the sample About text", /Use this panel for the longer version/],
  ["sample projects", /Sample entry\./],
  ["the template's own homepage", /Astro Portfolio Template <em>/],
]
for (const [label, pattern] of SAMPLES) {
  const count = pages.filter(({ markup }) => pattern.test(markup)).length
  if (count > 0)
    warnings.push(
      `${label} is still on ${count} ${count === 1 ? "page" : "pages"}`,
    )
}

for (const warning of warnings) console.warn(`warning  ${warning}`)
for (const problem of problems) console.error(`problem  ${problem}`)
console.log(
  `Checked ${pages.length} pages: ${problems.length} problems, ${warnings.length} warnings.`,
)
process.exit(problems.length > 0 ? 1 : 0)
