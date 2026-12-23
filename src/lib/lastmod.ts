import { slug } from "github-slugger"
import { globSync, readFileSync } from "node:fs"

/**
 * Last-modified dates for the sitemap, read from frontmatter because content
 * collections are not available in `astro.config.ts`. Pages without a dated
 * source are left out: search engines ignore dates that are not real.
 */
export function lastModified(): Map<string, string> {
  const dates = new Map<string, string>()
  const latest = (path: string, date: string) => {
    if (date > (dates.get(path) ?? "")) dates.set(path, date)
  }
  for (const section of ["blog", "gallery"]) {
    // The same files and ids as the loaders in `src/content.config.ts`: a folder
    // with an `index.md`, or a single file.
    const base = `src/content/${section}/`
    for (const file of globSync(`${base}**/*.md`)) {
      const path = file.replaceAll("\\", "/").slice(base.length)
      if (path.split("/").at(-1)?.startsWith("_")) continue
      const [, head = ""] = readFileSync(file, "utf8").split(/^---\r?$/m)
      if (/^draft:\s*true/m.test(head)) continue
      const field = (name: string) =>
        new RegExp(`^${name}:\\s*['"]?(\\d{4}-\\d\\d-\\d\\d)`, "m").exec(
          head,
        )?.[1]
      const date = field("updated") ?? field("date")
      if (!date) continue
      const id = path
        .replace(/(\/index)?\.md$/, "")
        .split("/")
        .map((part) => slug(part))
      // Series parts count towards the post they belong to.
      latest(`/${section}/${section === "blog" ? id[0] : id.join("/")}/`, date)
      latest(`/${section}/`, date)
      latest("/", date)
    }
  }
  return dates
}
