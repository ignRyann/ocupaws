import { useEffect, useRef, useState } from 'react'

// Counts the first number in `value` up from zero once it scrolls into view,
// keeping any prefix/suffix ("<24h", "3×", "95%"). Non-numeric values render as-is.
export default function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? parseFloat(match[2]) : 0
  const decimals = match?.[2].split('.')[1]?.length ?? 0

  const ref = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el || target === 0) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(target)
      return
    }

    let raf = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now() + 250   // let the card land first
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / duration))
        setCurrent(target * (1 - Math.pow(1 - t, 3)))   // ease-out cubic
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.5 })

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration])

  if (!match || target === 0) return <span>{value}</span>

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{match[1]}{current.toFixed(decimals)}{match[3]}</span>
    </span>
  )
}
