import { useState } from 'react'
import { Zap, Shield, Ban, PawPrint, ChevronDown, ChevronUp } from 'lucide-react'
import { solution } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const iconMap = { Zap, Shield, Ban, PawPrint }

export default function Solution() {
  const [expanded, setExpanded] = useState(false)
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="solution" className="section-pad bg-white" aria-labelledby="solution-heading">
      <div className="section-container" ref={containerRef}>
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="reveal eyebrow mb-4">{solution.eyebrow}</p>
          <h2 id="solution-heading" className="reveal section-heading mb-5">{solution.heading}</h2>
          <p className="reveal section-subheading">{solution.subtext}</p>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {solution.pillars.map((pillar, i) => {
            const IconComponent = iconMap[pillar.icon as keyof typeof iconMap]
            return (
              <div
                key={i}
                className="reveal flex flex-col p-6 rounded-2xl bg-gradient-to-b from-primary-50 to-white border border-primary-100"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center mb-4">
                  <IconComponent size={18} className="text-white" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-primary-900 mb-2">{pillar.title}</h3>
                <p className="text-primary-700/70 text-sm leading-relaxed flex-1">{pillar.body}</p>
              </div>
            )
          })}
        </div>

        {/* Mechanism */}
        <div className="reveal bg-gradient-to-br from-primary-950 to-primary-800 rounded-3xl p-8 md:p-12 text-white">
          <h3 className="font-bold text-2xl md:text-3xl mb-8 text-center">{solution.mechanism.heading}</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {solution.mechanism.steps.map((step, i) => (
              <div key={i} className="flex flex-col items-start">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-aqua-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div
                    className={`flex-1 h-px bg-aqua-500/30 ${i === solution.mechanism.steps.length - 1 ? 'opacity-0' : ''}`}
                    aria-hidden="true"
                  />
                </div>
                <h4 className="font-bold text-aqua-300 mb-2">{step.label}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable science detail */}
        <div className="reveal mt-6 border border-warm-200 rounded-2xl overflow-hidden">
          <button
            className="w-full flex items-center justify-between px-6 py-4 bg-warm-50 hover:bg-warm-100 transition-colors text-left"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            <span className="font-semibold text-primary-900">Read the science — deeper technical detail</span>
            {expanded ? (
              <ChevronUp size={18} className="text-primary-600 flex-shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown size={18} className="text-primary-600 flex-shrink-0" aria-hidden="true" />
            )}
          </button>
          {expanded && (
            <div className="px-6 pb-6 pt-4 space-y-4 text-sm text-primary-700/80 leading-relaxed bg-white">
              <p>
                [PLACEHOLDER] Detailed mechanism of action, including molecular pathway, active ingredient characterisation,
                formulation rationale, and supporting in vitro evidence. Replace this block with validated scientific copy
                following regulatory review.
              </p>
              <p>
                [PLACEHOLDER] Key references and publications supporting the mechanism. Include DOI links where available.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
