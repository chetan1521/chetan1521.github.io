import { useEffect, useRef } from 'react'

type Item = { x: number; y: number; lane: number; bad: boolean; speed: number; phase: number; state: 'raw' | 'ok' | 'refused'; vy: number; life: number }

const LANES = 6
const HEIGHT = 220

/** Records stream through a checkpoint: good ones are published in order, bad ones are refused. */
export default function DataStream() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const published = useRef<HTMLSpanElement>(null)
  const refused = useRef<HTMLSpanElement>(null)
  const breakData = useRef<() => void>(() => {})

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const items: Item[] = []
    const count = { ok: 0, bad: 0 }
    let width = 0
    let frame = 0
    let last = 0
    let wait = 0
    let burst = 0
    let flash = 0
    let colors = { raw: '', ok: '', bad: '', line: '' }

    const readColors = () => {
      const css = getComputedStyle(document.documentElement)
      const get = (name: string) => css.getPropertyValue(name).trim()
      colors = { raw: get('--muted'), ok: get('--accent'), bad: get('--warn'), line: get('--line') }
    }
    const laneY = (lane: number) => 34 + (lane * (HEIGHT - 84)) / (LANES - 1)
    const gate = () => width * 0.5
    const add = (x: number, bad: boolean) => {
      items.push({
        x, bad, y: 20 + Math.random() * (HEIGHT - 60), lane: Math.floor(Math.random() * LANES),
        speed: 90 + Math.random() * 70, phase: Math.random() * 6.3, state: 'raw', vy: 0, life: 1,
      })
    }
    const resize = () => {
      width = el.clientWidth
      const scale = Math.min(devicePixelRatio || 1, 2)
      el.width = width * scale
      el.height = HEIGHT * scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
    }
    const step = (dt: number) => {
      wait -= dt
      if (wait <= 0) {
        const bad = burst > 0 ? Math.random() < 0.75 : Math.random() < 0.07
        if (burst > 0) burst--
        add(-8, bad)
        wait = burst > 0 ? 0.03 : 38 / Math.max(width, 320)
      }
      flash = Math.max(0, flash - dt * 2.5)
      for (let i = items.length - 1; i >= 0; i--) {
        const p = items[i]
        if (p.state === 'raw') {
          p.x += p.speed * dt
          p.phase += dt * 3
          p.y += Math.sin(p.phase) * 22 * dt
          if (p.x >= gate() - 8) {
            if (p.bad) {
              p.state = 'refused'
              p.vy = -40 - Math.random() * 60
              count.bad++
              flash = 1
            } else {
              p.state = 'ok'
              count.ok++
            }
          }
        } else if (p.state === 'ok') {
          p.x += 130 * dt
          p.y += (laneY(p.lane) - p.y) * Math.min(1, dt * 6)
        } else {
          p.vy += 420 * dt
          p.y += p.vy * dt
          p.x -= 55 * dt
          p.life -= dt * 0.9
        }
        if (p.x > width + 12 || p.life <= 0 || p.y > HEIGHT + 12) items.splice(i, 1)
      }
    }
    const draw = () => {
      ctx.clearRect(0, 0, width, HEIGHT)
      ctx.fillStyle = colors.line
      for (let l = 0; l < LANES; l++) ctx.fillRect(gate() + 10, laneY(l), width - gate() - 10, 1)
      ctx.fillStyle = flash > 0.05 ? colors.bad : colors.ok
      ctx.beginPath()
      ctx.roundRect(gate() - 2, 12, 4, HEIGHT - 48, 2)
      ctx.fill()
      for (const p of items) {
        ctx.save()
        ctx.translate(p.x, p.y)
        if (p.bad) {
          ctx.globalAlpha = Math.max(0, p.life)
          ctx.fillStyle = colors.bad
          ctx.rotate(Math.PI / 4)
          ctx.fillRect(-5, -5, 10, 10)
        } else if (p.state === 'ok') {
          ctx.fillStyle = colors.ok
          ctx.beginPath()
          ctx.roundRect(-9, -3.5, 18, 7, 3.5)
          ctx.fill()
        } else {
          ctx.globalAlpha = 0.65
          ctx.fillStyle = colors.raw
          ctx.beginPath()
          ctx.arc(0, 0, 3.5, 0, 6.3)
          ctx.fill()
        }
        ctx.restore()
      }
      if (published.current) published.current.textContent = count.ok.toLocaleString('en-US')
      if (refused.current) refused.current.textContent = count.bad.toLocaleString('en-US')
    }
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      step(dt)
      draw()
      frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    readColors()
    resize()
    // Start with a full stream instead of an empty box.
    for (let i = 0; i < 260; i++) step(0.04)
    draw()

    breakData.current = () => {
      burst = 36
      if (still) {
        for (let i = 0; i < 90; i++) step(0.04)
        draw()
      }
    }

    const size = new ResizeObserver(() => { resize(); draw() })
    size.observe(el)
    const theme = new MutationObserver(() => { readColors(); draw() })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const seen = new IntersectionObserver(([entry]) => {
      stop()
      if (entry.isIntersecting && !still) {
        last = performance.now()
        frame = requestAnimationFrame(loop)
      }
    })
    seen.observe(el)
    return () => { stop(); size.disconnect(); theme.disconnect(); seen.disconnect() }
  }, [])

  return (
    <figure className="stream">
      <canvas ref={canvas} role="img" aria-label="Animation: raw records stream into a checkpoint. Good records are published in order and bad records are refused." />
      <figcaption>
        <p>A simulation of how I build: raw data in, only checked data out.</p>
        <p className="stream-counts"><strong ref={published}>0</strong> published</p>
        <p className="stream-counts bad"><strong ref={refused}>0</strong> refused</p>
        <button className="button" onClick={() => breakData.current()}>Break the data</button>
      </figcaption>
    </figure>
  )
}
