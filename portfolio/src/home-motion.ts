// Cache layout ranges on resize. Scrolling only writes paint values; it never controls the viewport.
export function bindHomeMotion(scene: HTMLElement) {
  const hero = scene.querySelector<HTMLElement>(".home-hero")!
  const work = scene.querySelector<HTMLElement>(".selected")!
  const about = scene.querySelector<HTMLElement>(".home-about")!
  const cards = Array.from(work.querySelectorAll<HTMLElement>(".project"))
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
  let frame = 0
  let measureNext = true
  let heroRange = [0, 1]
  let aboutRange = [0, 1]
  let cardRanges: number[][] = []

  function measure(y: number) {
    const viewport = window.innerHeight
    const intro = hero.getBoundingClientRect()
    const start = intro.top + y
    heroRange = [start + 22, start + intro.height * .78]
    const aboutTop = about.getBoundingClientRect().top + y
    const lastScroll = document.documentElement.scrollHeight - viewport
    const aboutEnd = Math.min(aboutTop - viewport * .38, lastScroll)
    aboutRange = [Math.min(aboutTop - viewport * .86, aboutEnd - viewport * .15), aboutEnd]
    cardRanges = cards.map(card => {
      const top = card.getBoundingClientRect().top + y
      return [top - viewport * .88, top - viewport * .23]
    })
  }

  function setProgress(node: HTMLElement, name: string, y: number, [start, end]: number[]) {
    const value = Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start))).toFixed(4)
    if (node.style.getPropertyValue(name) !== value) node.style.setProperty(name, value)
  }

  function render() {
    frame = 0
    if (preference.matches) return
    const y = window.scrollY
    if (measureNext) {
      measure(y)
      measureNext = false
    }
    setProgress(scene, "--handoff", y, heroRange)
    setProgress(about, "--bio-progress", y, aboutRange)
    cards.forEach((card, i) => setProgress(card, "--read", y, cardRanges[i]))
  }

  function queue() {
    if (!frame && !preference.matches) frame = requestAnimationFrame(render)
  }

  function refresh() {
    measureNext = true
    queue()
  }

  function sync() {
    if (frame) cancelAnimationFrame(frame)
    measureNext = true
    render()
  }

  function applyPreference() {
    scene.toggleAttribute("data-scrub", !preference.matches)
    sync()
  }

  const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refresh)
  for (const element of [hero, work, about, ...cards]) observer?.observe(element)
  window.addEventListener("scroll", queue, { passive: true })
  window.addEventListener("resize", refresh, { passive: true })
  preference.addEventListener("change", applyPreference)
  applyPreference()

  return {
    sync,
    dispose() {
      if (frame) cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", refresh)
      preference.removeEventListener("change", applyPreference)
    },
  }
}
