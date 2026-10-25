import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { hero } from '../content/config'

function EyeIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none" aria-hidden="true">
      {/* Outer glow rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[440px] h-[440px] rounded-full border border-aqua-400/10 animate-pulse-soft" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[360px] h-[360px] rounded-full border border-aqua-400/15 animate-pulse-soft [animation-delay:1s]" />
      </div>

      <svg
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full animate-float"
      >
        {/* Outer iris ring */}
        <circle cx="240" cy="240" r="170" fill="none" stroke="url(#outerRing)" strokeWidth="1.5" opacity="0.4"/>

        {/* Cornea boundary */}
        <circle cx="240" cy="240" r="140" fill="url(#corneaGrad)" opacity="0.15"/>
        <circle cx="240" cy="240" r="140" fill="none" stroke="url(#corneaStroke)" strokeWidth="1.5"/>

        {/* Iris texture */}
        <circle cx="240" cy="240" r="110" fill="url(#irisGrad)" opacity="0.7"/>
        {/* Iris lines */}
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i * 20 * Math.PI) / 180
          const x1 = 240 + 70  * Math.cos(angle)
          const y1 = 240 + 70  * Math.sin(angle)
          const x2 = 240 + 108 * Math.cos(angle)
          const y2 = 240 + 108 * Math.sin(angle)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2BB5CD" strokeWidth="0.6" opacity="0.35"/>
        })}

        {/* Pupil */}
        <circle cx="240" cy="240" r="52" fill="#0a2330" opacity="0.92"/>
        <circle cx="240" cy="240" r="44" fill="#051419"/>

        {/* Pupil sheen */}
        <ellipse cx="225" cy="225" rx="14" ry="10" fill="white" opacity="0.12" transform="rotate(-20 225 225)"/>
        <ellipse cx="222" cy="222" rx="5"  ry="3.5" fill="white" opacity="0.35" transform="rotate(-20 222 222)"/>

        {/* Treatment particles */}
        {[
          { cx: 295, cy: 165, r: 4.5 },
          { cx: 175, cy: 200, r: 3.5 },
          { cx: 310, cy: 290, r: 3   },
          { cx: 185, cy: 305, r: 4   },
          { cx: 260, cy: 150, r: 3   },
          { cx: 335, cy: 240, r: 3.5 },
          { cx: 148, cy: 245, r: 3   },
        ].map((p, i) => (
          <circle
            key={i}
            cx={p.cx} cy={p.cy} r={p.r}
            fill="#2BB5CD"
            opacity={0.6 + (i % 3) * 0.13}
          />
        ))}

        {/* Healing arc highlight */}
        <path
          d="M 140 240 A 100 100 0 0 1 340 240"
          stroke="url(#healingArc)"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        />

        <defs>
          <radialGradient id="corneaGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%"   stopColor="#2BB5CD"/>
            <stop offset="100%" stopColor="#0D5F78" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="corneaStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#2BB5CD" stopOpacity="0.8"/>
            <stop offset="100%" stopColor="#2BB5CD" stopOpacity="0.2"/>
          </linearGradient>
          <radialGradient id="irisGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%"   stopColor="#1480a8"/>
            <stop offset="60%"  stopColor="#0D5F78"/>
            <stop offset="100%" stopColor="#072b3a"/>
          </radialGradient>
          <linearGradient id="outerRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#2BB5CD" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#2BB5CD" stopOpacity="0.05"/>
          </linearGradient>
          <linearGradient id="healingArc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#2BB5CD" stopOpacity="0"/>
            <stop offset="50%"  stopColor="#2BB5CD" stopOpacity="0.9"/>
            <stop offset="100%" stopColor="#2BB5CD" stopOpacity="0"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120)
    return () => clearTimeout(t)
  }, [])

  const lines = hero.headline.split('\n')

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden"
      aria-label="Hero"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#2BB5CD 1px, transparent 1px), linear-gradient(90deg, #2BB5CD 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 70% 50%, rgba(43,181,205,0.12) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10 py-32 md:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Copy */}
          <div
            className="max-w-2xl"
            style={{
              opacity:   visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(28px)',
              transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
            }}
          >
            {/* Eyebrow */}
            <p className="eyebrow text-aqua-300 mb-5">{hero.eyebrow}</p>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-[1.04] tracking-tight mb-6">
              {lines.map((line, i) => (
                <span
                  key={i}
                  className="block"
                  style={{
                    opacity:   visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(16px)',
                    transition: `opacity 0.7s ease-out ${0.1 + i * 0.12}s, transform 0.7s ease-out ${0.1 + i * 0.12}s`,
                  }}
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* Subheading */}
            <p
              className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-xl"
              style={{
                opacity:   visible ? 1 : 0,
                transition: 'opacity 0.7s ease-out 0.5s',
              }}
            >
              {hero.subheading}
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 mb-12"
              style={{
                opacity:   visible ? 1 : 0,
                transition: 'opacity 0.7s ease-out 0.65s',
              }}
            >
              {hero.cta.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector(cta.href)?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className={
                    cta.variant === 'primary'
                      ? 'inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-aqua-500 text-white font-semibold text-sm hover:bg-aqua-400 transition-all duration-200 shadow-glow'
                      : 'inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 text-white font-semibold text-sm hover:bg-white/20 border border-white/20 transition-all duration-200'
                  }
                >
                  {cta.label}
                  {cta.variant === 'primary' && <ArrowRight size={16} />}
                </a>
              ))}
            </div>

            {/* Trust badges */}
            <div
              className="flex flex-wrap gap-3"
              style={{
                opacity:   visible ? 1 : 0,
                transition: 'opacity 0.7s ease-out 0.8s',
              }}
            >
              {hero.trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60"
                >
                  <CheckCircle size={13} className="text-aqua-400" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Illustration */}
          <div
            className="hidden lg:flex justify-center"
            style={{
              opacity:   visible ? 1 : 0,
              transform: visible ? 'translateX(0) scale(1)' : 'translateX(20px) scale(0.96)',
              transition: 'opacity 0.9s ease-out 0.3s, transform 0.9s ease-out 0.3s',
            }}
          >
            <EyeIllustration />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity:   visible ? 0.5 : 0,
          transition: 'opacity 1s ease-out 1.2s',
        }}
        aria-hidden="true"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}
