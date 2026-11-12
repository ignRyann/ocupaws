import { TrendingUp, ShieldCheck, Ban, Layers } from 'lucide-react'
import { benefits } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'
import CountUp from './ui/CountUp'

const iconMap = { TrendingUp, ShieldCheck, Ban, Layers }

export default function Benefits() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="benefits" className="section-pad bg-mist" aria-labelledby="benefits-heading">
      <div className="section-container" ref={containerRef}>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="reveal eyebrow mb-4">{benefits.eyebrow}</p>
          <h2 id="benefits-heading" className="reveal section-heading mb-3">{benefits.heading}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.metrics.map((metric, i) => {
            const IconComponent = iconMap[metric.icon as keyof typeof iconMap]
            return (
              <div
                key={i}
                className="reveal reveal-zoom card-base text-center flex flex-col items-center"
              >
                <div className="reveal-pop w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center mb-4">
                  <IconComponent size={22} className="text-white" aria-hidden="true" />
                </div>

                <p className="text-4xl font-extrabold text-primary-700 tracking-tight mb-1">
                  <CountUp value={metric.value} />
                </p>
                <p className="font-semibold text-primary-900 mb-3 text-sm uppercase tracking-wide">
                  {metric.label}
                </p>
                <p className="text-primary-600/60 text-xs leading-relaxed text-center">
                  {metric.detail}
                </p>
              </div>
            )
          })}
        </div>

        <p className="reveal mt-8 text-center placeholder-notice">
          Metric values marked [PLACEHOLDER] require validated clinical or preclinical data before publication.
        </p>
      </div>
    </section>
  )
}
