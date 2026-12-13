import { solution } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

export default function Solution() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="solution" className="section-pad bg-white" aria-labelledby="solution-heading">
      <div className="section-container" ref={containerRef}>
        <div className="max-w-3xl mb-14 md:mb-20">
          <h2 id="solution-heading" className="reveal section-heading mb-6">{solution.heading}</h2>
          <p className="reveal section-subheading">{solution.subtext}</p>
        </div>

        {/* Two actions, then what that means in practice: one row each */}
        <ul className="grid md:grid-cols-2 border-t border-primary-900/15">
          {solution.pillars.map((pillar, i) => (
            <li
              key={pillar.title}
              className={`reveal py-8 md:py-10 border-b border-primary-900/15 ${
                i % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:border-l'
              }`}
            >
              <h3 className="font-heading text-2xl md:text-[1.75rem] text-primary-900 mb-3">{pillar.title}</h3>
              <p className="text-primary-700/75 leading-relaxed max-w-[52ch]">{pillar.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
