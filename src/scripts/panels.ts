/* Panels: scroll tracking, article index bar, back to top, model loops, menus
   and the palette picker. Loaded once per page by the layout. */
import { PALETTE_STORAGE_KEY, PALETTES } from "@/lib/themes"
import { hashId } from "@/lib/utils"

const root = document.documentElement
const site = document.querySelector<HTMLElement>(".site")!
const toTop = site.querySelector(".totop")
const header = site.querySelector(".hd")
const bar = site.querySelector<HTMLElement>(".ix") // article pages only
const label = bar?.querySelector(".cur")
const drop = bar?.querySelector("details")
const barTitle = label?.textContent ?? ""

const links = [...site.querySelectorAll<HTMLAnchorElement>(".ix a, .toc a")]
const targets = [...new Set(links.map((a) => hashId(a.hash)))]
  .map((id) => document.getElementById(id))
  .filter((el) => el !== null)

const phone = matchMedia("(max-width: 860px)")
const calm = matchMedia("(prefers-reduced-motion: reduce)")

function update() {
  const y = root.scrollTop
  const max = root.scrollHeight - root.clientHeight

  // Back to top appears after half a screen.
  toTop?.toggleAttribute("data-show", y > root.clientHeight / 2)
  if (links.length === 0) return

  // Progress circle, 0 to 1.
  bar?.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0))

  // The current section is the last heading above the line under the header.
  // On phones the header is sticky, and 44px leaves room for the heading itself.
  const line =
    phone.matches && header ? header.getBoundingClientRect().bottom + 44 : 100
  let current: HTMLElement | undefined
  for (const target of targets)
    if (target.getBoundingClientRect().top <= line) current = target
  // A short last section never reaches that line, so the page end selects it.
  // The 2px allow for fractional scroll positions.
  if (max > 0 && y >= max - 2) current = targets.at(-1)

  for (const a of links) {
    const on = current !== undefined && hashId(a.hash) === current.id
    a.toggleAttribute("data-on", on)
    if (on) a.setAttribute("aria-current", "location")
    else a.removeAttribute("aria-current")
  }
  if (!bar || !label) return
  const text = bar.querySelector("a[data-on]")?.textContent ?? barTitle
  if (label.textContent !== text) label.textContent = text
}

site.addEventListener("click", (event) => {
  const target = event.target as Element
  if (target.closest(".pause")) {
    // One button stops everything that moves on the page.
    const still = site.classList.toggle("still")
    for (const button of site.querySelectorAll(".pause"))
      button.setAttribute(
        "aria-label",
        still ? "Play animation" : "Pause animation",
      )
  } else if (target.closest(".totop")) {
    scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" })
  } else if (drop && (target.closest(".ix a") || !target.closest(".ix"))) {
    drop.open = false
  }
  const search = target.closest(".menu [data-open-palette]")
  if (search) {
    // Hand focus to the menu button, so closing search returns there.
    const menu = search.closest("details")!
    menu.querySelector("summary")!.focus()
    menu.open = false
  }
  for (const menu of site.querySelectorAll<HTMLDetailsElement>(
    ".theme[open], .menu[open]",
  ))
    if (!menu.contains(target)) menu.open = false
})

site.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return
  const open = site.querySelector<HTMLDetailsElement>(
    ".theme[open], .menu[open], .ix details[open]",
  )
  if (!open) return
  open.open = false
  open.querySelector("summary")?.focus()
})

// Palette picker. The inline script in <head> restores the choice before paint.
const radios = site.querySelectorAll<HTMLInputElement>('input[name="theme"]')
for (const radio of radios) {
  radio.checked = radio.value === root.dataset.palette
  radio.addEventListener("change", () => {
    const palette = PALETTES.find(({ id }) => id === radio.value)
    if (!palette) return
    root.dataset.palette = palette.id
    root.dataset.theme = palette.mode
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", palette.background)
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, palette.id)
    } catch {}
  })
}

// Model loops: fetched after load, only for models on screen, and never when
// the visitor asks for less motion or less data.
const saveData = (navigator as { connection?: { saveData?: boolean } })
  .connection?.saveData
function startLoops() {
  if (calm.matches || saveData) return
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      // The file name is hashed at build time, so read it from the stylesheet.
      const url = /url\("?(.+?)"?\)/.exec(
        getComputedStyle(target).getPropertyValue("--mv"),
      )?.[1]
      if (!url) continue
      // Keep the still on screen until the loop has loaded.
      const loop = new Image()
      loop.onload = () => target.classList.add("on")
      loop.src = url
    }
  })
  for (const model of site.querySelectorAll(".anim")) observer.observe(model)
}
if (document.readyState === "complete") startLoops()
else addEventListener("load", startLoops)
calm.addEventListener("change", startLoops)

addEventListener("scroll", update, { passive: true })
addEventListener("resize", update)
update()
void document.fonts.ready.then(update)
