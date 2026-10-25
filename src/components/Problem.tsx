import { AlertCircle, Pill, Clock } from 'lucide-react'
import { problem } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const iconMap = { AlertCircle, Pill, Clock }

const tagColors = ['bg-red-50 text-red-700', 'bg-amber-50 text-amber-700', 'bg-orange-50 text-orange-700']

export default function Problem() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="problem" className="section-pad bg-warm-50" aria-labelledby="problem-heading">
      <div className="section-container" ref={containerRef}>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="reveal eyebrow mb-4">{problem.eyebrow}</p>
          <h2 id="problem-heading" className="reveal section-heading mb-5">{problem.heading}</h2>
          <p className="reveal section-subheading">{problem.subtext}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problem.cards.map((card, i) => {
            const IconComponent = iconMap[card.icon as keyof typeof iconMap]
            return (
              <div
                key={i}
                className="reveal card-base"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <IconComponent size={18} className="text-primary-600" aria-hidden="true" />
                  </div>
                  <span className={`badge mt-0.5 ${tagColors[i]}`}>{card.tag}</span>
                </div>
                <h3 className="font-bold text-lg text-primary-900 mb-3">{card.title}</h3>
                <p className="text-primary-700/70 text-sm leading-relaxed">{card.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
