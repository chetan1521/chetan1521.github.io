import { useEffect } from 'react'

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Eases sections in as they scroll into view, and runs the flow diagrams only while visible. */
export function useScrollMotion() {
  useEffect(() => {
    if (calm()) return
    const reveal = document.querySelectorAll('.section-head, .case, .more article, .trio article, .scores article, .controls, .feature, .repos article, .skills > div')
    const flows = document.querySelectorAll('.flow')
    const once = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (!e.isIntersecting) return
        e.target.classList.add('shown')
        once.unobserve(e.target)
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    reveal.forEach(el => { el.classList.add('reveal'); once.observe(el) })
    const live = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('running', e.isIntersecting)))
    flows.forEach(el => live.observe(el))
    return () => { once.disconnect(); live.disconnect() }
  }, [])
}
