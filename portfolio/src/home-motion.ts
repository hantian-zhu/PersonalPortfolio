const viewingMode = "(min-width: 850px) and (min-height: 550px) and (prefers-reduced-motion: no-preference)"
const clamp = (n: number) => Math.max(0, Math.min(1, n))

// Scroll distance is the timeline. There is no wheel/touch interception or timer.
export function bindHomeMotion(root: HTMLElement) {
  const rail = Array.from(root.querySelectorAll<HTMLElement>("[data-story]"))
  const plates = Array.from(root.querySelectorAll<HTMLElement>("[data-plate]"))
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>(".stage-index a"))
  const mode = matchMedia(viewingMode)
  let frame = 0
  let dirty = true
  let start = 0
  let boundaries: number[] = []
  let active = -1

  function paint() {
    frame = 0
    if (!mode.matches || !rail.length) return
    const y = window.scrollY
    const view = window.innerHeight
    if (dirty) {
      boundaries = rail.map(node => node.getBoundingClientRect().top + y - view * .36)
      start = root.getBoundingClientRect().top + y
      dirty = false
    }
    const duration = Math.min(view * .44, 345)
    root.style.setProperty("--opening-progress", clamp((y - start) / Math.max(1, boundaries[0] - start)).toFixed(4))
    let next = 0
    plates.forEach((plate, index) => {
      const incoming = index === 0 ? 1 : clamp((y - boundaries[index] + duration * .57) / duration)
      const outgoing = index + 1 === plates.length ? 0 : clamp((y - boundaries[index + 1] + duration * .57) / duration)
      plate.style.setProperty("--sheet", incoming.toFixed(4))
      plate.style.setProperty("--depart", outgoing.toFixed(4))
      if (incoming >= .54) next = index
    })
    if (next === active) return
    active = next
    root.dataset.current = String(active + 1)
    links.forEach((link, index) => {
      if (index === active) link.setAttribute("aria-current", "location")
      else link.removeAttribute("aria-current")
    })
  }

  function schedule() {
    if (!frame && mode.matches) frame = requestAnimationFrame(paint)
  }

  function refresh() {
    dirty = true
    schedule()
  }

  function sync() {
    if (frame) cancelAnimationFrame(frame)
    dirty = true
    paint()
  }

  function configure() {
    root.toggleAttribute("data-staged", mode.matches)
    if (!mode.matches) {
      delete root.dataset.current
      links.forEach(link => link.removeAttribute("aria-current"))
      active = -1
    }
    sync()
  }

  const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refresh)
  observer?.observe(root)
  rail.forEach(node => observer?.observe(node))
  mode.addEventListener("change", configure)
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", refresh, { passive: true })
  configure()

  return {
    sync,
    dispose() {
      if (frame) cancelAnimationFrame(frame)
      observer?.disconnect()
      mode.removeEventListener("change", configure)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", refresh)
    },
  }
}
