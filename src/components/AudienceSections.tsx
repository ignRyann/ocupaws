import { useEffect, useRef, useState } from 'react'
import {
  Stethoscope, Heart, Briefcase, ArrowRight,
  Pill, Repeat, UserX, ShieldAlert, Layers, Leaf, Droplet, Timer,
  Frown, Hand, ShieldCheck, Feather, PawPrint,
  Copy, TrendingDown, Unlock, AlertTriangle, Target, Shuffle, FlaskConical,
} from 'lucide-react'
import { forVets, forOwners, forPharma, type AudienceContent } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'
import YouTubeEmbed from './ui/YouTubeEmbed'
import { scrollToTarget } from '../lib/smoothScroll'

export type AudienceTab = 'vets' | 'owners' | 'pharma'

const TABS: { id: AudienceTab; label: string; Icon: typeof Stethoscope }[] = [
  { id: 'vets',   label: 'For Vets',          Icon: Stethoscope },
  { id: 'owners', label: 'For Animal Owners',  Icon: Heart },
  { id: 'pharma', label: 'For Pharma',         Icon: Briefcase },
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
    <div className="reveal reveal-left flex gap-4 p-5 rounded-2xl bg-white border border-slate-200">
      <div className="reveal-pop w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-slate-400" aria-hidden="true" />
      </div>
      <div>
        {label && <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 md:hidden">{label}</p>}
        <h5 className="font-semibold text-primary-900 mb-1">{point.title}</h5>
        <p className="text-primary-700/60 text-sm leading-relaxed">{point.body}</p>
      </div>
    </div>
  )
}

function SolutionCard({ point, label }: { point: Point; label?: string }) {
  const Icon = pointIcons[point.icon as keyof typeof pointIcons]
  return (
    <div className="reveal reveal-right flex gap-4 p-5 rounded-2xl bg-gradient-to-br from-primary-900 to-primary-700 text-white shadow-card">
      <div className="reveal-pop w-10 h-10 rounded-xl bg-aqua-500/20 flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-aqua-300" aria-hidden="true" />
      </div>
      <div>
        {label && <p className="text-[11px] font-semibold uppercase tracking-wider text-aqua-300 mb-1 md:hidden">{label}</p>}
        <h5 className="font-semibold mb-1 flex items-center gap-2 flex-wrap">
          {point.title}
          {point.badge && <span className="badge bg-aqua-500 text-white">{point.badge}</span>}
        </h5>
        <p className="text-white/70 text-sm leading-relaxed">{point.body}</p>
      </div>
    </div>
  )
}

function ColumnHeading({ heading, intro, className = '' }: { heading: string; intro: string; className?: string }) {
  return (
    <div className={className}>
      <h4 className="font-bold text-lg text-primary-900 mb-1.5">{heading}</h4>
      <p className="text-primary-700/60 text-sm leading-relaxed">{intro}</p>
    </div>
  )
}

function AudiencePanel({ content }: { content: AudienceContent }) {
  const { challenges, solutions, cta } = content

  return (
    <div className="space-y-12">
      {/* Intro + video */}
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="reveal reveal-left">
          <p className="eyebrow mb-3">{content.eyebrow}</p>
          <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">{content.heading}</h3>
          <p className="text-primary-700/70 leading-relaxed">{content.subtext}</p>
          {content.disclaimer && (
            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3.5 flex items-start gap-3">
              <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-amber-800 text-sm leading-relaxed font-medium" role="note">{content.disclaimer}</p>
            </div>
          )}
        </div>
        <div className="reveal reveal-right">
          <YouTubeEmbed id={content.video.id} title={content.video.title} />
        </div>
      </div>

      {/* Challenges → solutions */}
      {content.paired ? (
        // Each challenge sits beside the solution that answers it
        <div>
          <div className="hidden md:grid grid-cols-[1fr_3rem_1fr] gap-x-4 mb-5">
            <ColumnHeading className="reveal reveal-left" heading={challenges.heading} intro={challenges.intro} />
            <div />
            <ColumnHeading className="reveal reveal-right" heading={solutions.heading} intro={solutions.intro} />
          </div>
          <div className="space-y-4">
            {challenges.points.map((point, i) => (
              <div key={point.title} className="grid md:grid-cols-[1fr_3rem_1fr] gap-x-4 gap-y-2 items-stretch">
                <ChallengeCard point={point} label="Market gap" />
                {/* Connector — points down when stacked on mobile */}
                <div className="flex items-center justify-center" aria-hidden="true">
                  <div className="w-9 h-9 rounded-full bg-aqua-500 text-white flex items-center justify-center shadow-glow rotate-90 md:rotate-0">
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
          <div className="space-y-4">
            <ColumnHeading className="reveal reveal-left mb-1" heading={challenges.heading} intro={challenges.intro} />
            {challenges.points.map((point) => <ChallengeCard key={point.title} point={point} />)}
            {challenges.outro && (
              <p className="reveal reveal-left text-primary-700/70 text-sm leading-relaxed italic border-l-2 border-slate-300 pl-4">
                {challenges.outro}
              </p>
            )}
          </div>
          <div className="space-y-4">
            <ColumnHeading className="reveal reveal-right mb-1" heading={solutions.heading} intro={solutions.intro} />
            {solutions.points.map((point) => <SolutionCard key={point.title} point={point} />)}
          </div>
        </div>
      )}

      {/* Research network CTA */}
      <div className="reveal max-w-3xl mx-auto bg-gradient-to-r from-primary-600 to-aqua-600 rounded-3xl p-8 md:p-10 text-white text-center">
        <h4 className="font-bold text-2xl mb-2">{cta.heading}</h4>
        <p className="text-aqua-100 font-medium mb-3">{cta.subheading}</p>
        <p className="text-white/80 text-sm leading-relaxed mb-7 max-w-xl mx-auto">{cta.body}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={cta.survey.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary-800 font-semibold text-sm hover:bg-white/90 transition-colors"
          >
            {cta.survey.label}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <a
            href={cta.contact.href}
            onClick={(e) => { e.preventDefault(); scrollToTarget(cta.contact.href) }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 text-white font-semibold text-sm border border-white/30 hover:bg-white/20 transition-colors"
          >
            {cta.contact.label}
          </a>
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
      className="section-pad bg-mist relative"
      aria-label="Audience sections"
    >
      {/* Invisible anchors so header nav links still scroll here */}
      <div id="for-vets"   className="absolute top-0" aria-hidden="true" />
      <div id="for-owners" className="absolute top-0" aria-hidden="true" />
      <div id="for-pharma" className="absolute top-0" aria-hidden="true" />

      <div className="section-container" ref={containerRef}>
        {/* Tab bar */}
        <div
          className="reveal flex flex-col sm:flex-row gap-2 sm:gap-1 bg-white border border-slate-200 rounded-2xl p-1.5 mb-12 max-w-xl mx-auto shadow-card"
          role="tablist"
          aria-label="Audience"
        >
          {TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`tabpanel-${id}`}
                id={`audtab-${id}`}
                onClick={() => switchTab(id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
                  transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-primary-600 hover:bg-primary-50'
                }`}
              >
                <Icon size={15} aria-hidden="true" />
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
