import { Eye, AlertTriangle, UserCheck } from 'lucide-react'
import { forOwners } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const iconMap = { Eye, AlertTriangle, UserCheck }

export default function ForOwners() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="for-owners" className="section-pad bg-warm-50" aria-labelledby="for-owners-heading">
      <div className="section-container" ref={containerRef}>
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="reveal eyebrow mb-4">{forOwners.eyebrow}</p>
          <h2 id="for-owners-heading" className="reveal section-heading mb-5">{forOwners.heading}</h2>
          <p className="reveal section-subheading">{forOwners.subtext}</p>
        </div>

        {/* Important disclaimer */}
        <div className="reveal max-w-2xl mx-auto mb-12 bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-amber-800 text-sm leading-relaxed font-medium" role="alert">
            {forOwners.disclaimer}
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {forOwners.cards.map((card, i) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap]
            return (
              <div
                key={i}
                className="reveal card-base"
                style={{ transitionDelay: `${i * 110}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-aqua-100 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-aqua-600" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-primary-900 mb-2">{card.title}</h3>
                <p className="text-primary-700/70 text-sm leading-relaxed">{card.body}</p>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="reveal max-w-xl mx-auto bg-white border border-warm-200 rounded-3xl p-8 text-center shadow-card">
          <h3 className="font-bold text-xl text-primary-900 mb-3">{forOwners.cta.label}</h3>
          <p className="text-primary-700/70 text-sm leading-relaxed mb-6">{forOwners.cta.body}</p>
          <a
            href="https://www.vetster.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Find a veterinarian near you
          </a>
          <p className="mt-4 text-xs text-warm-400">
            OcuPaws is not yet available. This link takes you to an independent veterinary finder service.
          </p>
        </div>
      </div>
    </section>
  )
}
