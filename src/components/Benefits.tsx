import { benefits } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

export default function Benefits() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="benefits" className="section-pad bg-mist" aria-labelledby="benefits-heading">
      <div className="section-container" ref={containerRef}>
        <h2 id="benefits-heading" className="reveal section-heading max-w-3xl mb-14 md:mb-16">
          {benefits.heading}
        </h2>

        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-primary-900/15">
          {benefits.metrics.map((metric, i) => (
            <div
              key={metric.label}
              className={`reveal flex flex-col pt-8 pb-2 sm:pr-8 ${
                i > 0 ? 'lg:pl-8 lg:border-l lg:border-primary-900/15' : ''
              } ${i % 2 === 1 ? 'sm:pl-8 sm:border-l sm:border-primary-900/15 lg:border-l' : ''}`}
            >
              <dd className="order-1 font-heading text-6xl md:text-7xl text-primary-900 leading-none tracking-[-0.02em] mb-5">
                {metric.value}
              </dd>
              <dt className="order-2 font-semibold text-primary-900 mb-2">{metric.label}</dt>
              <dd className="order-3 text-primary-700/75 leading-relaxed">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
