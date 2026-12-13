import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Pill, Repeat, UserX, ShieldAlert, Layers, Leaf, Droplet, Timer,
  Frown, Hand, ShieldCheck, Feather, PawPrint,
  Copy, TrendingDown, Unlock, AlertTriangle, Target, Shuffle, FlaskConical,
} from 'lucide-react'
import { forVets, forOwners, forPharma, type AudienceContent } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'
import YouTubeEmbed from './ui/YouTubeEmbed'
import { scrollToTarget } from '../lib/smoothScroll'

export type AudienceTab = 'vets' | 'owners' | 'pharma'

const TABS: { id: AudienceTab; label: string }[] = [
  { id: 'vets',   label: 'Vets' },
  { id: 'owners', label: 'Animal owners' },
  { id: 'pharma', label: 'Pharma' },
]

// ─── Panel content ────────────────────────────────────────────
const pointIcons = {
  Pill, Repeat, UserX, ShieldAlert, Layers, Leaf, Droplet, Timer,
  Frown, Hand, ShieldCheck, Feather, PawPrint,
  Copy, TrendingDown, Unlock, AlertTriangle, Target, Shuffle, FlaskConical,
} as const

type Point = AudienceContent['challenges']['points'][number]

function ChallengeCard({ point, label }: { point: Point; label?: string }) {
  const Icon = pointIcons[point.icon as keyof typeof pointIcons]
  return (
    <div className="reveal flex gap-4 py-5 border-t border-primary-900/10">
      <Icon size={20} strokeWidth={1.75} className="text-primary-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
      <div>
        {label && <p className="text-sm text-primary-700/50 mb-1 md:hidden">{label}</p>}
        <h5 className="font-semibold text-primary-900 mb-1">{point.title}</h5>
        <p className="text-primary-700/70 leading-relaxed">{point.body}</p>
      </div>
    </div>
  )
}

function SolutionCard({ point, label }: { point: Point; label?: string }) {
  const Icon = pointIcons[point.icon as keyof typeof pointIcons]
  return (
    <div className="reveal flex gap-4 py-5 pl-5 border-l-2 border-aqua-500 bg-aqua-50/60">
      <Icon size={20} strokeWidth={1.75} className="text-aqua-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
      <div className="pr-5">
        {label && <p className="text-sm text-aqua-700 mb-1 md:hidden">{label}</p>}
        <h5 className="font-semibold text-primary-900 mb-1 flex items-center gap-2 flex-wrap">
          {point.title}
          {point.badge && <span className="badge bg-primary-900 text-white">{point.badge}</span>}
        </h5>
        <p className="text-primary-700/75 leading-relaxed">{point.body}</p>
      </div>
    </div>
  )
}

function ColumnHeading({ heading, intro, className = '' }: { heading: string; intro: string; className?: string }) {
  return (
    <div className={className}>
      <h4 className="font-heading text-2xl text-primary-900 mb-2 text-balance">{heading}</h4>
      <p className="text-primary-700/70 leading-relaxed">{intro}</p>
    </div>
  )
}

function AudiencePanel({ content }: { content: AudienceContent }) {
  const { challenges, solutions, cta } = content

  return (
    <div className="space-y-16 md:space-y-20">
      {/* Intro + video */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="reveal">
          <h3 className="section-heading text-3xl md:text-4xl lg:text-5xl mb-5">{content.heading}</h3>
          <p className="text-primary-700/75 text-lg leading-relaxed max-w-[60ch]">{content.subtext}</p>
          {content.disclaimer && (
            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3.5 flex items-start gap-3">
              <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-amber-800 text-sm leading-relaxed font-medium" role="note">{content.disclaimer}</p>
            </div>
          )}
        </div>
        <div className="reveal">
          <YouTubeEmbed id={content.video.id} title={content.video.title} />
        </div>
      </div>

      {/* Challenges → solutions */}
      {content.paired ? (
        // Each challenge sits beside the solution that answers it
        <div>
          <div className="hidden md:grid grid-cols-[1fr_3rem_1fr] gap-x-4 mb-5">
            <ColumnHeading className="reveal" heading={challenges.heading} intro={challenges.intro} />
            <div />
            <ColumnHeading className="reveal" heading={solutions.heading} intro={solutions.intro} />
          </div>
          <div className="space-y-3">
            {challenges.points.map((point, i) => (
              <div key={point.title} className="grid md:grid-cols-[1fr_3rem_1fr] gap-x-4 gap-y-2 items-stretch">
                <ChallengeCard point={point} label="Market gap" />
                {/* Connector — points down when stacked on mobile */}
                <div className="flex items-center justify-center" aria-hidden="true">
                  <div className="w-8 h-8 rounded-full border border-aqua-500 text-aqua-600 flex items-center justify-center rotate-90 md:rotate-0">
                    <ArrowRight size={16} />
                  </div>
                </div>
                <SolutionCard point={solutions.points[i]} label="OcuPaws" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Two independent columns: the problems, then how OcuPaws helps
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-10">
          <div>
            <ColumnHeading className="reveal mb-6" heading={challenges.heading} intro={challenges.intro} />
            {challenges.points.map((point) => <ChallengeCard key={point.title} point={point} />)}
            {challenges.outro && (
              <p className="reveal mt-4 text-primary-700/75 leading-relaxed font-heading text-lg border-l-2 border-aqua-500 pl-4">
                {challenges.outro}
              </p>
            )}
          </div>
          <div className="space-y-3">
            <ColumnHeading className="reveal mb-6" heading={solutions.heading} intro={solutions.intro} />
            {solutions.points.map((point) => <SolutionCard key={point.title} point={point} />)}
          </div>
        </div>
      )}

      {/* Research network CTA */}
      <div className="reveal grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-6 border-t border-primary-900/15 pt-10">
        <h4 className="font-heading text-3xl md:text-4xl text-primary-900">{cta.heading}</h4>
        <div>
          <p className="text-primary-700/75 leading-relaxed mb-7 max-w-[60ch]">{cta.body}</p>
          <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={cta.survey.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center"
          >
            {cta.survey.label}
          </a>
          <a
            href={cta.contact.href}
            onClick={(e) => { e.preventDefault(); scrollToTarget(cta.contact.href) }}
            className="btn-secondary justify-center"
          >
            {cta.contact.label}
          </a>
          </div>
        </div>
      </div>
    </div>
  )
}

const PANEL_CONTENT: Record<AudienceTab, AudienceContent> = {
  vets:   forVets,
  owners: forOwners,
  pharma: forPharma,
}

// ─── Combined section ─────────────────────────────────────────
export default function AudienceSections() {
  const [activeTab, setActiveTab] = useState<AudienceTab>('vets')
  const [animating, setAnimating] = useState(false)
  const prevTab = useRef<AudienceTab>('vets')
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  // Listen for external tab-switch events (from nav + audience router)
  useEffect(() => {
    const handler = (e: Event) => {
      const tab = (e as CustomEvent<AudienceTab>).detail
      if (tab === activeTab) return
      setAnimating(true)
      setTimeout(() => {
        setActiveTab(tab)
        prevTab.current = tab
        setAnimating(false)
      }, 180)
    }
    window.addEventListener('ocupaws:audience', handler)
    return () => window.removeEventListener('ocupaws:audience', handler)
  }, [activeTab])

  const switchTab = (tab: AudienceTab) => {
    if (tab === activeTab) return
    setAnimating(true)
    setTimeout(() => {
      setActiveTab(tab)
      prevTab.current = tab
      setAnimating(false)
    }, 180)
  }

  return (
    <section
      ref={sectionRef}
      id="audience-sections"
      className="section-pad bg-white relative"
      aria-label="Audience sections"
    >
      {/* Invisible anchors so header nav links still scroll here */}
      <div id="for-vets"   className="absolute top-0" aria-hidden="true" />
      <div id="for-owners" className="absolute top-0" aria-hidden="true" />
      <div id="for-pharma" className="absolute top-0" aria-hidden="true" />

      <div className="section-container" ref={containerRef}>
        {/* Tab bar */}
        <div
          className="reveal flex gap-6 sm:gap-10 border-b border-primary-900/15 mb-14 md:mb-16 overflow-x-auto overflow-y-hidden"
          role="tablist"
          aria-label="Audience"
          onKeyDown={(e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
            const i = TABS.findIndex((t) => t.id === activeTab)
            const next = TABS[(i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length].id
            switchTab(next)
            document.getElementById(`audtab-${next}`)?.focus()
          }}
        >
          {TABS.map(({ id, label }) => {
            const isActive = activeTab === id
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`tabpanel-${id}`}
                id={`audtab-${id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => switchTab(id)}
                className={`-mb-px whitespace-nowrap pb-4 border-b-2 font-heading text-2xl md:text-3xl transition-colors duration-200 ${
                  isActive
                    ? 'border-aqua-500 text-primary-900'
                    : 'border-transparent text-primary-700/45 hover:text-primary-900'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>

        {/* Content panel */}
        <div
          id={`tabpanel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`audtab-${activeTab}`}
          style={{
            opacity:   animating ? 0 : 1,
            transform: animating ? 'translateY(8px)' : 'translateY(0)',
            transition: 'opacity 0.18s ease-out, transform 0.18s ease-out',
          }}
        >
          <AudiencePanel key={activeTab} content={PANEL_CONTENT[activeTab]} />
        </div>
      </div>
    </section>
  )
}
