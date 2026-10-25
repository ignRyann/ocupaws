import { FileText, ExternalLink, FlaskConical } from 'lucide-react'
import { evidence } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const statusColor: Record<string, string> = {
  Completed: 'bg-accent-50 text-accent-700',
  Planned:   'bg-aqua-50 text-aqua-700',
  Ongoing:   'bg-amber-50 text-amber-700',
}

const typeColor: Record<string, string> = {
  Preclinical: 'bg-primary-50 text-primary-700',
  Clinical:    'bg-aqua-50 text-aqua-700',
}

export default function Evidence() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="evidence" className="section-pad bg-warm-50" aria-labelledby="evidence-heading">
      <div className="section-container" ref={containerRef}>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="reveal eyebrow mb-4">{evidence.eyebrow}</p>
          <h2 id="evidence-heading" className="reveal section-heading mb-5">{evidence.heading}</h2>
          <p className="reveal section-subheading">{evidence.subtext}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {evidence.studies.map((study, i) => (
            <div
              key={i}
              className="reveal card-base flex flex-col"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className={`badge ${typeColor[study.type] ?? 'bg-warm-100 text-warm-700'}`}>
                  <FlaskConical size={11} aria-hidden="true" />
                  {study.type}
                </span>
                <span className={`badge ${statusColor[study.status] ?? 'bg-warm-100 text-warm-700'}`}>
                  {study.status}
                </span>
              </div>

              <h3 className="font-bold text-primary-900 mb-2 text-sm leading-snug">{study.title}</h3>
              <p className="text-xs text-primary-600/60 mb-3">
                <span className="font-medium">Species / model:</span> {study.animals}
              </p>
              <p className="text-sm text-primary-700/70 leading-relaxed flex-1">{study.finding}</p>

              {study.link ? (
                <a
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-800 transition-colors"
                >
                  <FileText size={13} aria-hidden="true" />
                  View publication
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-4 text-xs text-warm-400 italic">
                  Publication / summary available on request once data is validated.
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="reveal mt-8 text-center placeholder-notice">
          All study data marked [PLACEHOLDER] requires validation before publication. Contact us for the current evidence package.
        </p>
      </div>
    </section>
  )
}
