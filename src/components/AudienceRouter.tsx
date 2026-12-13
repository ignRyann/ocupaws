import { ArrowRight } from 'lucide-react'
import { audienceRouter } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'
import type { AudienceTab } from './AudienceSections'
import { scrollToTarget } from '../lib/smoothScroll'

const AUDIENCE_TAB_MAP: Record<string, AudienceTab> = {
  '#for-vets':   'vets',
  '#for-owners': 'owners',
  '#for-pharma': 'pharma',
}

export default function AudienceRouter() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section
      id="audience"
      className="relative bg-black pt-8 pb-24 md:pb-32"
      aria-labelledby="audience-heading"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <h2 id="audience-heading" className="reveal text-white/55 text-lg mb-6">
          {audienceRouter.heading}
        </h2>

        <ul className="border-t border-white/15">
          {audienceRouter.cards.map((card) => (
            <li key={card.href} className="reveal border-b border-white/15">
              <a
                href={card.href}
                onClick={(e) => {
                  e.preventDefault()
                  const tab = AUDIENCE_TAB_MAP[card.href]
                  if (tab) window.dispatchEvent(new CustomEvent('ocupaws:audience', { detail: tab }))
                  scrollToTarget(tab ? '#audience-sections' : card.href)
                }}
                className="group grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] items-center gap-x-10 gap-y-3 py-7 md:py-9
                  focus-visible:outline-offset-0"
              >
                <span className="font-heading text-[2rem] sm:text-5xl lg:text-6xl leading-none tracking-[-0.02em] text-white
                  transition-[color,transform] duration-300 group-hover:text-aqua-300 md:group-hover:translate-x-2">
                  {card.title}
                </span>
                <span className="text-white/60 leading-relaxed max-w-[46ch]">{card.body}</span>
                <span className="hidden md:flex items-center gap-2 text-sm font-semibold text-white/70 group-hover:text-aqua-300 transition-colors">
                  {card.cta}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
