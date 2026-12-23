export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export function formatMonth(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date)
}

export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date)
}

export const isSubpost = (id: string) => id.includes("/")

export const subpostSlug = (id: string) => id.split("/")[1]

export const normalizePath = (pathname: string) => {
  try {
    return decodeURIComponent(pathname).replace(/\/+$/, "")
  } catch {
    return pathname.replace(/\/+$/, "")
  }
}

export const hashId = (hash: string) => decodeURIComponent(hash.slice(1))

export function getWordCount(body: string): number {
  const text = body.replace(/<[^>]*>/g, "").replace(/[#*_~`>\-|]/g, "")
  return text.split(/\s+/).filter((word) => word.length > 0).length
}

export function getReadingTime(wordCount: number): number {
  return Math.ceil(wordCount / 238)
}

/** Address of a tag page. Tags may contain spaces. */
export const tagHref = (tag: string) =>
  `/tags/${encodeURIComponent(tag.toLowerCase())}/`

export const readingTime = (body = "") => getReadingTime(getWordCount(body))

/** JSON-LD that is safe inside a <script> element. */
export const jsonLd = (data: object) =>
  JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c",
  )
