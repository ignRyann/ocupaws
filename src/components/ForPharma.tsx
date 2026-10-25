import { Globe, Lightbulb, BarChart2, Handshake, ArrowRight } from 'lucide-react'
import { forPharma } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const iconMap = { Globe, Lightbulb, BarChart2, Handshake }

export default function ForPharma() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="for-pharma" className="section-pad bg-primary-950" aria-labelledby="for-pharma-heading">
      <div className="section-container" ref={containerRef}>
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="reveal eyebrow text-aqua-400 mb-4">{forPharma.eyebrow}</p>
          <h2 id="for-pharma-heading" className="reveal text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
            {forPharma.heading}
          </h2>
          <p className="reveal text-lg text-white/60 leading-relaxed">{forPharma.subtext}</p>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {forPharma.pillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon as keyof typeof iconMap]
            return (
              <div
                key={i}
                className="reveal flex gap-5 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-aqua-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={18} className="text-aqua-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">{pillar.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{pillar.body}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="reveal max-w-2xl mx-auto bg-gradient-to-r from-aqua-600 to-primary-600 rounded-3xl p-8 md:p-10 text-white text-center">
          <h3 className="font-bold text-2xl mb-3">{forPharma.cta.heading}</h3>
          <p className="text-white/80 text-sm leading-relaxed mb-6">{forPharma.cta.body}</p>
          <a
            href={forPharma.cta.href}
            onClick={(e) => { e.preventDefault(); document.querySelector(forPharma.cta.href)?.scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary-800 font-semibold text-sm hover:bg-white/90 transition-colors"
          >
            {forPharma.cta.label}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
