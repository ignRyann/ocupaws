import { ExternalLink, Rss, FlaskConical, Handshake, Megaphone } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const LINKEDIN_URL = 'https://www.linkedin.com/company/ocupaws/home/'

const topics = [
  { icon: FlaskConical, label: 'Research updates',           body: 'Progress on preclinical and clinical development.' },
  { icon: Handshake,    label: 'Partnership announcements',  body: 'New collaborations and commercial opportunities.' },
  { icon: Megaphone,    label: 'Company news',               body: 'Team milestones, events, and conference appearances.' },
  { icon: Rss,          label: 'Industry insights',          body: 'Perspectives on animal health and antimicrobial stewardship.' },
]

function LinkedInLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

export default function LinkedIn() {
  const cardRef = useScrollReveal<HTMLDivElement>()

  return (
    <section id="news" className="section-pad bg-warm-50" aria-labelledby="linkedin-heading">
      <div className="section-container">
        <div
          ref={cardRef}
          className="reveal max-w-4xl mx-auto bg-white rounded-3xl border border-warm-200 shadow-card overflow-hidden"
        >
          {/* Top band */}
          <div className="bg-[#0A66C2] px-8 md:px-12 py-10 text-white flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <LinkedInLogo className="w-8 h-8 text-[#0A66C2]" />
              </div>
              <div>
                <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-0.5">Follow us on</p>
                <h2 id="linkedin-heading" className="text-2xl md:text-3xl font-bold leading-tight">LinkedIn</h2>
              </div>
            </div>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0A66C2] font-bold text-sm
                hover:bg-white/90 transition-colors flex-shrink-0 self-start md:self-auto"
            >
              Follow OcuPaws
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Body */}
          <div className="px-8 md:px-12 py-10">
            <p className="text-primary-700/80 text-base leading-relaxed mb-8 max-w-xl">
              Stay up to date with OcuPaws's development milestones, partnerships, and insights into the future of animal eye care — all on our LinkedIn page.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {topics.map(({ icon: Icon, label, body }) => (
                <div key={label} className="flex gap-3 p-4 rounded-xl bg-warm-50 border border-warm-200">
                  <div className="w-8 h-8 rounded-lg bg-[#0A66C2]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={15} className="text-[#0A66C2]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900 text-sm mb-0.5">{label}</p>
                    <p className="text-primary-600/60 text-xs leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A66C2] text-white font-semibold text-sm
                hover:bg-[#004182] transition-colors"
            >
              <LinkedInLogo className="w-4 h-4" />
              View OcuPaws on LinkedIn
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
