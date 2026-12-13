import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { solution } from '../content/config'

// A cornea seen under a vet's cobalt-blue exam light. Fluorescein dye glows
// green wherever the surface is damaged, so the stain is the clearest way to
// show the four steps: drop lands, bacteria can't attach, the stain shrinks,
// the eye is clear.

const FLUORESCEIN = '#c6f25b'
const EASE = [0.22, 1, 0.36, 1] as const

// Bacteria start clustered on the ulcer and are pushed outwards once protected
const BACTERIA = [
  { x: 128, y: 120, r: 20,  ox: 60,  oy: 52  },
  { x: 150, y: 108, r: -35, ox: 168, oy: 28  },
  { x: 112, y: 146, r: 60,  ox: 30,  oy: 150 },
  { x: 160, y: 140, r: 10,  ox: 250, oy: 96  },
  { x: 136, y: 160, r: -70, ox: 92,  oy: 262 },
  { x: 104, y: 112, r: 45,  ox: 40,  oy: 92  },
  { x: 172, y: 122, r: -15, ox: 270, oy: 150 },
]

// Ulcer scale and opacity at each step
const ULCER = [
  { scale: 1,    opacity: 1 },
  { scale: 1,    opacity: 1 },
  { scale: 0.42, opacity: 0.8 },
  { scale: 0,    opacity: 0 },
]

function Eye({ step }: { step: number }) {
  const reduce = useReducedMotion()
  const t = (duration: number, delay = 0) => (reduce ? { duration: 0 } : { duration, delay, ease: EASE })

  return (
    <svg viewBox="0 0 300 300" className="w-full h-full" role="img"
      aria-label={[
        'A damaged cornea glowing green under fluorescein stain, with a drop about to land.',
        'Bacteria pushed away from the damaged area.',
        'The green stained area shrinking as the cornea repairs.',
        'A clear cornea with no stained area left.',
      ][step]}
    >
      <defs>
        <radialGradient id="hs-cornea" cx="45%" cy="40%" r="65%">
          <stop offset="0%"   stopColor="#3150d6" />
          <stop offset="55%"  stopColor="#1a2c8f" />
          <stop offset="100%" stopColor="#0a124a" />
        </radialGradient>
        <radialGradient id="hs-pupil" cx="50%" cy="50%" r="50%">
          <stop offset="0%"  stopColor="#03061c" />
          <stop offset="85%" stopColor="#060b2e" />
          <stop offset="100%" stopColor="#101c63" />
        </radialGradient>
        <filter id="hs-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="hs-clip"><circle cx="150" cy="150" r="140" /></clipPath>
      </defs>

      {/* Cornea and iris */}
      <circle cx="150" cy="150" r="140" fill="url(#hs-cornea)" />
      <g clipPath="url(#hs-clip)" opacity="0.35">
        {Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2
          const r1 = 48 + (i % 3) * 4
          const r2 = 96 + (i % 5) * 6
          return (
            <line key={i}
              x1={150 + Math.cos(a) * r1} y1={150 + Math.sin(a) * r1}
              x2={150 + Math.cos(a) * r2} y2={150 + Math.sin(a) * r2}
              stroke="#8fa6ff" strokeWidth="0.8"
            />
          )
        })}
      </g>
      <circle cx="150" cy="150" r="104" fill="none" stroke="#7d93f5" strokeOpacity="0.25" />
      <circle cx="150" cy="150" r="44" fill="url(#hs-pupil)" />

      {/* Ulcer and bacteria sit up and to the left, straddling the pupil edge */}
      <g transform="translate(-30 -36)">
      {/* Fluorescein-stained ulcer */}
      <motion.g
        style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        initial={false}
        animate={ULCER[step]}
        transition={t(1.1)}
        filter="url(#hs-glow)"
      >
        <path
          d="M108 112c10-20 40-26 58-14 16 10 20 30 10 46-9 15-30 26-50 20-20-5-30-22-26-36 2-6 4-11 8-16z"
          fill={FLUORESCEIN} fillOpacity="0.85"
        />
        <path d="M122 118c8-8 24-8 32 0" stroke="#efffc4" strokeOpacity="0.7" strokeWidth="2" fill="none" />
      </motion.g>

      {/* Bacteria: settled on the ulcer, then pushed off */}
      {BACTERIA.map((b, i) => {
        const away = step >= 1
        return (
          <motion.rect key={i}
            width="12" height="5" rx="2.5"
            fill="#ff8a7a"
            initial={false}
            animate={{
              x: (away ? b.ox : b.x) - 6,
              y: (away ? b.oy : b.y) - 2.5,
              rotate: b.r + (away ? 40 : 0),
              opacity: step === 0 ? 0.95 : step === 1 ? 0.55 : 0,
            }}
            transition={t(1.2, i * 0.04)}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        )
      })}

      </g>

      {/* Protective film forming over the surface */}
      <motion.circle cx="150" cy="150" r="136" fill="none" stroke="#77d8ea" strokeWidth="2"
        initial={false}
        animate={{ pathLength: step >= 1 ? 1 : 0, opacity: step >= 1 && step < 3 ? 0.8 : step === 3 ? 0.35 : 0 }}
        transition={t(1.4)}
        style={{ rotate: -90, transformOrigin: '150px 150px', transformBox: 'view-box' }}
      />

      {/* The drop, then its ripple */}
      <motion.path
        d="M150 0c6 10 12 17 12 25a12 12 0 0 1-24 0c0-8 6-15 12-25z"
        fill="#bfeefa"
        initial={false}
        animate={step === 0 ? { y: [-40, 92], opacity: [0, 1, 1, 0] } : { y: -40, opacity: 0 }}
        transition={reduce ? { duration: 0 } : step === 0
          ? { duration: 1.1, ease: 'easeIn', repeat: Infinity, repeatDelay: 1.2, times: [0, 0.15, 0.9, 1] }
          : { duration: 0.2 }}
      />
      <motion.circle cx="150" cy="128" r="10" fill="none" stroke="#bfeefa" strokeWidth="1.5"
        initial={false}
        animate={step === 0 && !reduce ? { r: [6, 70], opacity: [0.8, 0] } : { r: 6, opacity: 0 }}
        transition={step === 0 && !reduce ? { duration: 1.2, delay: 1, repeat: Infinity, repeatDelay: 1.1, ease: 'easeOut' } : { duration: 0.2 }}
      />

      {/* Specular highlight: brightens once the eye is clear */}
      <motion.ellipse cx="112" cy="96" rx="22" ry="12" fill="white"
        transform="rotate(-30 112 96)"
        initial={false}
        animate={{ opacity: step === 3 ? 0.55 : 0.22 }}
        transition={t(1)}
      />
      <circle cx="194" cy="196" r="4" fill="white" opacity="0.25" />
    </svg>
  )
}

export default function HealingSequence() {
  const { heading, steps } = solution.mechanism
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  // The step crossing the middle band of the viewport is the active one
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    stepRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="how-it-works"
      className="relative bg-cobalt-950 text-white"
      aria-labelledby="how-heading"
    >
      <div className="section-container grid lg:grid-cols-2 gap-x-16">
        {/* Sticky eye: pinned at the top on small screens, beside the steps from lg up */}
        <div className="sticky self-start top-16 md:top-20 z-10 h-[46svh] lg:h-[calc(100svh-5rem)] flex flex-col items-center justify-center
          bg-cobalt-950 lg:bg-transparent pt-4 pb-2">
          <div className="relative w-full max-w-[min(100%,36svh)] lg:max-w-[460px] aspect-square">
            <div className="absolute inset-[-12%] rounded-full bg-[radial-gradient(circle,rgba(49,80,214,0.35),transparent_65%)]" aria-hidden="true" />
            <Eye step={active} />
          </div>
          <p className="mt-4 lg:mt-8 text-xs sm:text-sm text-white/55 text-center max-w-[36ch]">
            <span className="inline-block w-2 h-2 rounded-full mr-2 align-middle" style={{ background: FLUORESCEIN }} aria-hidden="true" />
            Fluorescein dye glows green where the cornea is damaged. Illustration of the intended effect.
          </p>
        </div>

        {/* Steps */}
        <div className="relative pb-[20svh] lg:pb-[30svh]">
          <h2 id="how-heading" className="font-heading text-4xl md:text-5xl leading-[1.05] tracking-[-0.015em] pt-10 lg:pt-[30svh] mb-6 lg:mb-10">
            {heading}
          </h2>
          <ol className="relative">
            {/* Progress rail */}
            <span className="absolute left-[11px] top-3 bottom-3 w-px bg-white/15" aria-hidden="true" />
            <span
              className="absolute left-[11px] top-3 w-px bg-aqua-300 origin-top transition-[height] duration-700 ease-out"
              style={{ height: `calc(${(active / (steps.length - 1)) * 100}% - 1.5rem)` }}
              aria-hidden="true"
            />
            {steps.map((step, i) => {
              const state = i === active ? 'current' : i < active ? 'done' : 'next'
              return (
                <li
                  key={step.label}
                  ref={(el) => { stepRefs.current[i] = el }}
                  data-step={i}
                  aria-current={state === 'current' ? 'step' : undefined}
                  className="relative grid grid-cols-[24px_1fr] gap-x-6 min-h-[42svh] lg:min-h-[52svh] py-6 items-start"
                >
                  <span
                    className={`relative mt-2 w-[23px] h-[23px] rounded-full border flex items-center justify-center text-[11px] tabular-nums transition-colors duration-500 ${
                      state === 'next' ? 'border-white/25 text-white/40 bg-cobalt-950' : 'border-aqua-300 text-cobalt-950 bg-aqua-300'
                    }`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className={`transition-opacity duration-500 ${state === 'current' ? 'opacity-100' : 'opacity-40'}`}>
                    <h3 className="font-heading text-3xl md:text-4xl mb-3">{step.label}</h3>
                    <p className="text-white/75 text-lg leading-relaxed max-w-[44ch]">{step.description}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
