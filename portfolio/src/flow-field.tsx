import { useEffect, useRef, useState } from "react"

const pathCount = 13
const pointsPerPath = 42

function ordinate(t: number, lane: number, time: number) {
  const bend = Math.sin(t * 5.3 - 0.9) * .16
  const spread = .58 + .42 * Math.sin(t * Math.PI)
  const drift = Math.sin(t * 5 - time * .46 + lane * .17) * .022
  return .58 - t * .20 + bend + lane * .04 * spread + drift
}

function paint(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  ctx.clearRect(0, 0, width, height)
  for (let path = 0; path < pathCount; path++) {
    const lane = path - (pathCount - 1) / 2
    const opacity = path % 4 === 2 ? .36 : .19
    ctx.strokeStyle = `rgba(124, 189, 166, ${opacity})`
    ctx.lineWidth = path % 4 === 2 ? 1.15 : .75
    ctx.beginPath()
    ctx.moveTo(0, ordinate(0, lane, time) * height)
    for (let point = 1; point <= pointsPerPath; point++) {
      const progress = point / pointsPerPath
      ctx.lineTo(progress * width, ordinate(progress, lane, time) * height)
    }
    ctx.stroke()
  }

  for (const [index, lane] of [-5, -1, 3, 5].entries()) {
    const progress = (time * .072 + .27 + index * .19) % 1
    const start = Math.max(0, progress - .11)
    const gradient = ctx.createLinearGradient(start * width, 0, progress * width, 0)
    gradient.addColorStop(0, "rgba(142, 225, 199, 0)")
    gradient.addColorStop(1, index % 2 ? "rgba(178, 222, 174, .94)" : "rgba(132, 229, 213, .96)")
    ctx.strokeStyle = gradient
    ctx.lineWidth = 1.75
    ctx.beginPath()
    ctx.moveTo(start * width, ordinate(start, lane, time) * height)
    for (let point = 1; point <= 9; point++) {
      const t = start + (progress - start) * (point / 9)
      ctx.lineTo(t * width, ordinate(t, lane, time) * height)
    }
    ctx.stroke()
    ctx.fillStyle = "#c2eedd"
    ctx.beginPath()
    ctx.arc(progress * width, ordinate(progress, lane, time) * height, 1.7, 0, Math.PI * 2)
    ctx.fill()
  }
}

export function FlowField({ t }: { t: (zh: string, en: string) => string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)
  const [paused, setPaused] = useState(() => {
    try { return sessionStorage.getItem("portfolio-background") === "paused" } catch { return false }
  })
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const playing = !paused && !reducedMotion

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const change = () => setReducedMotion(preference.matches)
    preference.addEventListener("change", change)
    return () => preference.removeEventListener("change", change)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let frame = 0
    let lastFrame = 0
    let visible = false

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      if (!width || !height) return
      const density = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.ceil(width * density)
      canvas.height = Math.ceil(height * density)
      ctx.setTransform(density, 0, 0, density, 0, 0)
      paint(ctx, width, height, time.current)
    }

    const draw = (timestamp: number) => {
      const elapsed = lastFrame ? timestamp - lastFrame : 0
      if (!lastFrame || elapsed >= 32) {
        time.current += Math.min(elapsed, 66) / 1000
        lastFrame = timestamp
        if (width && height) paint(ctx, width, height, time.current)
      }
      frame = window.requestAnimationFrame(draw)
    }

    const sync = () => {
      if (playing && visible && !document.hidden) {
        if (!frame) frame = window.requestAnimationFrame(draw)
      } else {
        window.cancelAnimationFrame(frame)
        frame = 0
        lastFrame = 0
      }
    }

    resize()
    const sizing = new ResizeObserver(resize)
    sizing.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    visibility.observe(canvas)
    document.addEventListener("visibilitychange", sync)

    return () => {
      window.cancelAnimationFrame(frame)
      sizing.disconnect()
      visibility.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [playing])

  const toggle = () => {
    try { sessionStorage.setItem("portfolio-background", paused ? "playing" : "paused") } catch { /* Controls also work without storage. */ }
    setPaused(!paused)
  }

  return <>
    <div className="flow-layer" aria-hidden="true">
      <div className="flow-light" />
      <canvas ref={canvasRef} className="flow-drawing" data-playing={playing} />
    </div>
    {!reducedMotion && <button className="flow-control" type="button" onClick={toggle}>
      <span className="flow-icon" data-paused={paused} aria-hidden="true" />
      {paused ? t("恢复背景动效", "Resume background") : t("暂停背景动效", "Pause background")}
    </button>}
  </>
}
