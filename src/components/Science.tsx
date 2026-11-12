import { useState } from 'react'
import { science } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

export default function Science() {
  const [activeTab, setActiveTab] = useState(science.tabs[0].id)
  const containerRef = useScrollRevealGroup<HTMLDivElement>()
  const tab = science.tabs.find((t) => t.id === activeTab)!

  return (
    <section id="science" className="section-pad bg-white" aria-labelledby="science-heading">
      <div className="section-container" ref={containerRef}>
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="reveal eyebrow mb-4">{science.eyebrow}</p>
          <h2 id="science-heading" className="reveal section-heading mb-5">{science.heading}</h2>
          <p className="reveal section-subheading">{science.subtext}</p>
        </div>

        {/* Tab nav */}
        <div
          className="reveal flex flex-wrap gap-2 justify-center mb-8"
          role="tablist"
          aria-label="Science sections"
        >
          {science.tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={activeTab === t.id}
              aria-controls={`tabpanel-${t.id}`}
              id={`tab-${t.id}`}
              onClick={() => setActiveTab(t.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === t.id
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 text-primary-700 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div
          id={`tabpanel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          className="reveal bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-10"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {tab.content.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-card"
              >
                <h3 className="font-bold text-primary-900 mb-3 text-base">{item.heading}</h3>
                <p className="text-primary-700/70 text-sm leading-relaxed">{item.body}</p>
                {item.body.startsWith('[PLACEHOLDER]') && (
                  <p className="placeholder-notice mt-2">
                    This section requires validated content from the scientific/regulatory team.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
