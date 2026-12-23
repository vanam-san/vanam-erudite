/** Colors of the active palette, for drawing. */
export type Ink = { fg: string; ac: string; mu: string; su: string }
export type Draw = (
  ctx: CanvasRenderingContext2D,
  size: { width: number; height: number },
  ink: Ink,
) => void

/**
 * Runs a canvas animation. It stops while the canvas is off screen, while the
 * page's pause button is on, and when the visitor prefers reduced motion, where
 * a single frame stays visible.
 */
export function animate(canvas: HTMLCanvasElement, draw: Draw) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const calm = matchMedia("(prefers-reduced-motion: reduce)")
  const site = document.querySelector(".site")
  const size = { width: 0, height: 0 }
  let frame = 0
  let visible = false

  const paint = () => {
    const style = getComputedStyle(document.documentElement)
    const color = (name: string) => style.getPropertyValue(name).trim()
    draw(ctx, size, {
      fg: color("--fg"),
      ac: color("--ac"),
      mu: color("--mu"),
      su: color("--su"),
    })
  }
  const loop = () => {
    paint()
    frame = requestAnimationFrame(loop)
  }
  // Always cancel first: this runs on every change, and two loops must not stack.
  const sync = () => {
    cancelAnimationFrame(frame)
    if (visible && !calm.matches && !site?.classList.contains("still")) loop()
  }

  new ResizeObserver(() => {
    // Draw in CSS pixels on a sharper bitmap. Above 2x the extra pixels cost
    // more than they show. Setting the size also clears the canvas, so repaint.
    const scale = Math.min(devicePixelRatio, 2)
    size.width = canvas.clientWidth
    size.height = canvas.clientHeight
    canvas.width = size.width * scale
    canvas.height = size.height * scale
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    paint()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(canvas)
  if (site)
    new MutationObserver(sync).observe(site, { attributeFilter: ["class"] })
  new MutationObserver(paint).observe(document.documentElement, {
    attributeFilter: ["data-palette"],
  })
  calm.addEventListener("change", sync)
}
