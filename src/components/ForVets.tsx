import { useState } from 'react'
import { TrendingUp, CheckCircle, ShieldOff, BookOpen, ChevronDown, ChevronUp } from 'lucide-react'
import { forVets } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const iconMap = { TrendingUp, CheckCircle, ShieldOff, BookOpen }

export default function ForVets() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="for-vets" className="section-pad bg-white" aria-labelledby="for-vets-heading">
      <div className="section-container" ref={containerRef}>
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="reveal eyebrow mb-4">{forVets.eyebrow}</p>
          <h2 id="for-vets-heading" className="reveal section-heading mb-5">{forVets.heading}</h2>
          <p className="reveal section-subheading">{forVets.subtext}</p>
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 gap-5 mb-16">
          {forVets.benefits.map((b, i) => {
            const Icon = iconMap[b.icon as keyof typeof iconMap]
            return (
              <div
                key={i}
                className="reveal flex gap-4 p-6 rounded-2xl bg-primary-50 border border-primary-100"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={18} className="text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-primary-900 mb-1.5">{b.title}</h3>
                  <p className="text-primary-700/70 text-sm leading-relaxed">{b.body}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* FAQ */}
        <div className="reveal max-w-2xl mx-auto mb-14">
          <h3 className="font-bold text-xl text-primary-900 mb-5">Frequently asked questions</h3>
          <div className="space-y-3" role="list">
            {forVets.faq.map((item, i) => (
              <div
                key={i}
                className="border border-warm-200 rounded-2xl overflow-hidden"
                role="listitem"
              >
                <button
                  className="w-full flex items-center justify-between px-5 py-4 bg-warm-50 hover:bg-warm-100 transition-colors text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-medium text-primary-900 text-sm pr-4">{item.q}</span>
                  {openFaq === i
                    ? <ChevronUp size={16} className="text-primary-500 flex-shrink-0" aria-hidden="true" />
                    : <ChevronDown size={16} className="text-primary-500 flex-shrink-0" aria-hidden="true" />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 pt-3 bg-white text-sm text-primary-700/70 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA box */}
        <div className="reveal max-w-2xl mx-auto bg-gradient-to-br from-primary-900 to-primary-700 rounded-3xl p-8 md:p-10 text-white text-center">
          <h3 className="font-bold text-2xl mb-4">{forVets.ctaHeading}</h3>
          <p className="text-white/70 text-sm mb-6 leading-relaxed">
            Register your interest to receive our full veterinary data package, protocol guidance, and updates on availability.
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-aqua-500 text-white font-semibold text-sm hover:bg-aqua-400 transition-colors"
          >
            Request veterinary information
          </a>
        </div>
      </div>
    </section>
  )
}
