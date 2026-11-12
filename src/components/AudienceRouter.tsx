import { Stethoscope, Heart, Briefcase, ArrowRight } from 'lucide-react'
import { audienceRouter } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'
import type { AudienceTab } from './AudienceSections'

const AUDIENCE_TAB_MAP: Record<string, AudienceTab> = {
  '#for-vets':   'vets',
  '#for-owners': 'owners',
  '#for-pharma': 'pharma',
}

const iconMap = { Stethoscope, Heart, Briefcase }

const accentClasses: Record<string, { icon: string; border: string; bg: string; cta: string }> = {
  aqua: {
    icon:   'text-aqua-300 bg-aqua-500/15',
    border: 'border-white/10 hover:border-aqua-400/50',
    bg:     'hover:bg-aqua-500/10',
    cta:    'text-aqua-300 group-hover:text-aqua-200',
  },
  primary: {
    icon:   'text-primary-200 bg-primary-400/20',
    border: 'border-white/10 hover:border-primary-300/50',
    bg:     'hover:bg-primary-400/10',
    cta:    'text-primary-200 group-hover:text-white',
  },
  accent: {
    icon:   'text-accent-300 bg-accent-500/15',
    border: 'border-white/10 hover:border-accent-400/50',
    bg:     'hover:bg-accent-500/10',
    cta:    'text-accent-300 group-hover:text-accent-200',
  },
}

export default function AudienceRouter() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section
      id="audience"
      className="section-pad relative bg-black"
      aria-label={audienceRouter.heading}
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <h2 className="reveal text-center section-heading text-white mb-12">
          {audienceRouter.heading}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {audienceRouter.cards.map((card, i) => {
            const IconComponent = iconMap[card.icon as keyof typeof iconMap]
            const ac = accentClasses[card.accent]
            return (
              <a
                key={i}
                href={card.href}
                onClick={(e) => {
                  e.preventDefault()
                  const tab = AUDIENCE_TAB_MAP[card.href]
                  if (tab) {
                    window.dispatchEvent(new CustomEvent('ocupaws:audience', { detail: tab }))
                    document.querySelector('#audience-sections')?.scrollIntoView({ behavior: 'smooth' })
                  } else {
                    document.querySelector(card.href)?.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className={`reveal group flex flex-col p-8 rounded-2xl border bg-white/[0.04] backdrop-blur-md
                  shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 ${ac.border} ${ac.bg}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${ac.icon}`}>
                  <IconComponent size={22} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-xl text-white mb-3">{card.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm flex-1">{card.body}</p>
                <div className={`mt-6 flex items-center gap-1.5 font-semibold text-sm ${ac.cta}`}>
                  {card.cta}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
