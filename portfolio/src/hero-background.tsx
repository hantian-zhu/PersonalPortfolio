import { useEffect, useRef, useState } from "react"

export function HeroBackground({ t }: { t: (zh: string, en: string) => string }) {
  const artwork = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(() => {
    try { return sessionStorage.getItem("portfolio-background") === "paused" } catch { return false }
  })
  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const change = () => setReducedMotion(preference.matches)
    preference.addEventListener("change", change)
    return () => preference.removeEventListener("change", change)
  }, [])

  useEffect(() => {
    const layer = artwork.current
    if (!layer) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(layer)
    return () => observer.disconnect()
  }, [])

  function toggle() {
    const next = !paused
    try { sessionStorage.setItem("portfolio-background", next ? "paused" : "playing") } catch { /* The control works without storage. */ }
    setPaused(next)
  }

  return <>
    <div ref={artwork} className="hero-art" aria-hidden="true" data-playing={inView && !paused && !reducedMotion}>
      <div className="hero-wash" />
      <div className="hero-light" />
      <div className="hero-glass"><div className="hero-sheen" /></div>
    </div>
    {!reducedMotion && <button className="flow-control" type="button" onClick={toggle}>
      <span className="flow-icon" data-paused={paused} aria-hidden="true" />
      {paused ? t("恢复背景动效", "Resume background") : t("暂停背景动效", "Pause background")}
    </button>}
  </>
}
