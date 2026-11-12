import { useEffect, useRef } from 'react'

// Small out-of-focus particles drifting behind the hero and audience sections.
// Nearer particles are larger, blurrier and move faster on scroll, giving depth.

const COLOURS = ['43,181,205', '119,216,234', '106,143,192']   // aqua-500, aqua-300, primary-400

// Seeded random so the layout is identical on every render
function seeded(seed: number) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const rand = seeded(11)
const PARTICLES = Array.from({ length: 56 }, () => {
  const depth = rand()   // 0 = far, 1 = near
  return {
    x:       rand() * 100,
    y:       rand() * 100,
    size:    3 + depth * depth * 22,
    blur:    depth * 7,
    opacity: 0.25 + rand() * 0.45,
    colour:  COLOURS[Math.floor(rand() * COLOURS.length)],
    speed:   (depth - 0.35) * 0.35,
  }
})

export default function ParticleField() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const update = () => {
      raf = 0
      const r = wrap.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight) return
      dotRefs.current.forEach((dot, i) => {
        if (dot) dot.style.transform = `translate3d(0, ${r.top * PARTICLES[i].speed}px, 0)`
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 z-[1] overflow-hidden pointer-events-none mix-blend-screen"
      aria-hidden="true"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          ref={(el) => { dotRefs.current[i] = el }}
          className="absolute rounded-full will-change-transform"
          style={{
            left:       `${p.x}%`,
            top:        `${p.y}%`,
            width:      p.size,
            height:     p.size,
            opacity:    p.opacity,
            filter:     p.blur > 0.5 ? `blur(${p.blur.toFixed(1)}px)` : undefined,
            background: `radial-gradient(circle, rgba(${p.colour},1) 0%, rgba(${p.colour},0.5) 45%, rgba(${p.colour},0) 70%)`,
          }}
        />
      ))}
    </div>
  )
}
