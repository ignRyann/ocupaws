import { problem } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

export default function Problem() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="problem" className="section-pad bg-mist" aria-labelledby="problem-heading">
      <div className="section-container section-grid" ref={containerRef}>
        <div>
          <h2 id="problem-heading" className="reveal section-heading mb-6">{problem.heading}</h2>
          <p className="reveal section-subheading">{problem.subtext}</p>
        </div>

        <ul className="ruled border-y border-primary-900/10">
          {problem.cards.map((card) => (
            <li key={card.title} className="reveal py-7 md:py-8">
              <h3 className="font-heading text-2xl md:text-[1.75rem] text-primary-900 mb-2">{card.title}</h3>
              <p className="text-primary-700/75 leading-relaxed max-w-[60ch]">{card.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
