import { useState, useEffect, useRef } from 'react'
import {
  Stethoscope, Heart, Briefcase,
  TrendingUp, CheckCircle, ShieldOff, BookOpen,
  Eye, AlertTriangle, UserCheck,
  Globe, Lightbulb, BarChart2, Handshake,
  ChevronDown, ChevronUp, ArrowRight,
} from 'lucide-react'
import { forVets, forOwners, forPharma } from '../content/config'

export type AudienceTab = 'vets' | 'owners' | 'pharma'

const TABS: { id: AudienceTab; label: string; Icon: typeof Stethoscope }[] = [
  { id: 'vets',   label: 'For Vets',          Icon: Stethoscope },
  { id: 'owners', label: 'For Animal Owners',  Icon: Heart },
  { id: 'pharma', label: 'For Pharma',         Icon: Briefcase },
]

// ─── Vets content ─────────────────────────────────────────────
const vetBenefitIcons = { TrendingUp, CheckCircle, ShieldOff, BookOpen } as const

function VetsPanel() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  return (
    <div className="space-y-12">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">{forVets.eyebrow}</p>
        <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">{forVets.heading}</h3>
        <p className="text-primary-700/70 leading-relaxed">{forVets.subtext}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {forVets.benefits.map((b, i) => {
          const Icon = vetBenefitIcons[b.icon as keyof typeof vetBenefitIcons]
          return (
            <div key={i} className="flex gap-4 p-6 rounded-2xl bg-primary-50 border border-primary-100">
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon size={18} className="text-white" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-bold text-primary-900 mb-1.5">{b.title}</h4>
                <p className="text-primary-700/70 text-sm leading-relaxed">{b.body}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="max-w-2xl">
        <h4 className="font-bold text-xl text-primary-900 mb-5">Frequently asked questions</h4>
        <div className="space-y-3" role="list">
          {forVets.faq.map((item, i) => (
            <div key={i} className="border border-warm-200 rounded-2xl overflow-hidden" role="listitem">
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

      <div className="bg-gradient-to-br from-primary-900 to-primary-700 rounded-3xl p-8 md:p-10 text-white text-center max-w-2xl">
        <h4 className="font-bold text-xl mb-3">{forVets.ctaHeading}</h4>
        <p className="text-white/70 text-sm mb-6 leading-relaxed">
          Register your interest to receive our full veterinary data package and updates on availability.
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
  )
}

// ─── Owners content ───────────────────────────────────────────
const ownerCardIcons = { Eye, AlertTriangle, UserCheck } as const

function OwnersPanel() {
  return (
    <div className="space-y-10">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">{forOwners.eyebrow}</p>
        <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">{forOwners.heading}</h3>
        <p className="text-primary-700/70 leading-relaxed">{forOwners.subtext}</p>
      </div>

      <div className="max-w-2xl bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 flex items-start gap-3">
        <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-amber-800 text-sm leading-relaxed font-medium" role="alert">
          {forOwners.disclaimer}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {forOwners.cards.map((card, i) => {
          const Icon = ownerCardIcons[card.icon as keyof typeof ownerCardIcons]
          return (
            <div key={i} className="card-base">
              <div className="w-10 h-10 rounded-xl bg-aqua-100 flex items-center justify-center mb-4">
                <Icon size={18} className="text-aqua-600" aria-hidden="true" />
              </div>
              <h4 className="font-bold text-primary-900 mb-2">{card.title}</h4>
              <p className="text-primary-700/70 text-sm leading-relaxed">{card.body}</p>
            </div>
          )
        })}
      </div>

      <div className="max-w-sm bg-white border border-warm-200 rounded-3xl p-8 text-center shadow-card">
        <h4 className="font-bold text-lg text-primary-900 mb-2">{forOwners.cta.label}</h4>
        <p className="text-primary-700/70 text-sm leading-relaxed mb-5">{forOwners.cta.body}</p>
        <a href="https://www.vetster.com" target="_blank" rel="noopener noreferrer" className="btn-primary">
          Find a veterinarian
        </a>
        <p className="mt-3 text-xs text-warm-400">OcuPaws is not yet available.</p>
      </div>
    </div>
  )
}

// ─── Pharma content ───────────────────────────────────────────
const pharmaIcons = { Globe, Lightbulb, BarChart2, Handshake } as const

function PharmaPanel() {
  return (
    <div className="space-y-10">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">{forPharma.eyebrow}</p>
        <h3 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">{forPharma.heading}</h3>
        <p className="text-primary-700/70 leading-relaxed">{forPharma.subtext}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {forPharma.pillars.map((pillar, i) => {
          const Icon = pharmaIcons[pillar.icon as keyof typeof pharmaIcons]
          return (
            <div key={i} className="card-base flex gap-5">
              <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon size={18} className="text-primary-600" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-bold text-primary-900 mb-2">{pillar.title}</h4>
                <p className="text-primary-700/70 text-sm leading-relaxed">{pillar.body}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="max-w-2xl bg-gradient-to-r from-primary-600 to-aqua-600 rounded-3xl p-8 md:p-10 text-white text-center">
        <h4 className="font-bold text-xl mb-3">{forPharma.cta.heading}</h4>
        <p className="text-white/80 text-sm leading-relaxed mb-6">{forPharma.cta.body}</p>
        <a
          href={forPharma.cta.href}
          onClick={(e) => { e.preventDefault(); document.querySelector(forPharma.cta.href)?.scrollIntoView({ behavior: 'smooth' }) }}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary-800 font-semibold text-sm hover:bg-white/90 transition-colors"
        >
          {forPharma.cta.label}
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

// ─── Combined section ─────────────────────────────────────────
export default function AudienceSections() {
  const [activeTab, setActiveTab] = useState<AudienceTab>('vets')
  const [animating, setAnimating] = useState(false)
  const prevTab = useRef<AudienceTab>('vets')
  const sectionRef = useRef<HTMLElement>(null)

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
      className="section-pad bg-warm-50 relative"
      aria-label="Audience sections"
    >
      {/* Invisible anchors so header nav links still scroll here */}
      <div id="for-vets"   className="absolute top-0" aria-hidden="true" />
      <div id="for-owners" className="absolute top-0" aria-hidden="true" />
      <div id="for-pharma" className="absolute top-0" aria-hidden="true" />

      <div className="section-container">
        {/* Tab bar */}
        <div
          className="flex flex-col sm:flex-row gap-2 sm:gap-1 bg-white border border-warm-200 rounded-2xl p-1.5 mb-12 max-w-xl mx-auto shadow-card"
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
          {activeTab === 'vets'   && <VetsPanel />}
          {activeTab === 'owners' && <OwnersPanel />}
          {activeTab === 'pharma' && <PharmaPanel />}
        </div>
      </div>
    </section>
  )
}
