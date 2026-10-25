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
    icon:   'text-aqua-500 bg-aqua-50',
    border: 'border-aqua-200 hover:border-aqua-300',
    bg:     'hover:bg-aqua-50/30',
    cta:    'text-aqua-600 hover:text-aqua-700',
  },
  primary: {
    icon:   'text-primary-600 bg-primary-50',
    border: 'border-primary-200 hover:border-primary-300',
    bg:     'hover:bg-primary-50/30',
    cta:    'text-primary-600 hover:text-primary-700',
  },
  accent: {
    icon:   'text-accent-600 bg-accent-50',
    border: 'border-accent-200 hover:border-accent-300',
    bg:     'hover:bg-accent-50/30',
    cta:    'text-accent-700 hover:text-accent-800',
  },
}

export default function AudienceRouter() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section
      id="audience"
      className="section-pad bg-white border-b border-warm-200/60"
      aria-label={audienceRouter.heading}
    >
      <div className="section-container" ref={containerRef}>
        <h2 className="reveal text-center section-heading mb-12">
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
                className={`reveal group flex flex-col p-8 rounded-2xl border bg-white shadow-card
                  transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 ${ac.border} ${ac.bg}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${ac.icon}`}>
                  <IconComponent size={22} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-xl text-primary-900 mb-3">{card.title}</h3>
                <p className="text-primary-700/70 leading-relaxed text-sm flex-1">{card.body}</p>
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
