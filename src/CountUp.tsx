import { useEffect, useRef } from 'react'
import { calm } from './useScrollMotion'

/** Counts up to the first number in the text, such as "400,000+". */
export default function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    const found = text.match(/[\d,]+/)
    const target = found ? Number(found[0].replace(/,/g, '')) : 0
    if (!el || !found || target === 0 || calm()) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1300)
      const value = Math.round(target * (1 - (1 - t) ** 4))
      el.textContent = text.replace(found[0], value.toLocaleString('en-US'))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); el.textContent = text }
  }, [text])
  return <span ref={ref}>{text}</span>
}
