import { useState, type KeyboardEvent } from 'react'
import { science } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

export default function Science() {
  const [activeTab, setActiveTab] = useState(science.tabs[0].id)
  const containerRef = useScrollRevealGroup<HTMLDivElement>()
  const tab = science.tabs.find((t) => t.id === activeTab)!

  // Arrow keys move between tabs, per the WAI-ARIA tabs pattern
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const i = science.tabs.findIndex((t) => t.id === activeTab)
    const next = science.tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + science.tabs.length) % science.tabs.length]
    setActiveTab(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <section id="science" className="section-pad bg-mist" aria-labelledby="science-heading">
      <div className="section-container" ref={containerRef}>
        <div className="section-grid mb-14 md:mb-16">
          <h2 id="science-heading" className="reveal section-heading">{science.heading}</h2>
          <p className="reveal section-subheading lg:pt-3">{science.subtext}</p>
        </div>

        {/* Tab nav */}
        <div
          className="reveal flex gap-8 border-b border-primary-900/15 overflow-x-auto overflow-y-hidden"
          role="tablist"
          aria-label="Science"
          onKeyDown={onKeyDown}
        >
          {science.tabs.map((t) => {
            const selected = activeTab === t.id
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={selected}
                aria-controls={`tabpanel-${t.id}`}
                id={`tab-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(t.id)}
                className={`-mb-px whitespace-nowrap pb-4 pt-1 border-b-2 font-medium transition-colors duration-200 ${
                  selected
                    ? 'border-aqua-500 text-primary-900'
                    : 'border-transparent text-primary-700/60 hover:text-primary-900'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        {/* Tab content */}
        <div
          id={`tabpanel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          className="grid md:grid-cols-3 gap-x-10 gap-y-8 pt-10"
        >
          {tab.content.map((item) => (
            <div key={item.heading}>
              <h3 className="font-heading text-2xl text-primary-900 mb-3">{item.heading}</h3>
              <p className="text-primary-700/75 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
