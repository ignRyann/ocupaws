import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, siteConfig } from '../content/config'
import type { AudienceTab } from './AudienceSections'

const AUDIENCE_TAB_MAP: Record<string, AudienceTab> = {
  '#for-vets':   'vets',
  '#for-owners': 'owners',
  '#for-pharma': 'pharma',
}

export default function Header() {
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // Page scroll progress bar — written straight to the DOM to avoid re-rendering on every scroll
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Active section tracking
  useEffect(() => {
    const ids = nav.links.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          setActiveSection(visible[visible.length - 1].target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const audienceTab = AUDIENCE_TAB_MAP[href]
    if (audienceTab) {
      window.dispatchEvent(new CustomEvent('ocupaws:audience', { detail: audienceTab }))
      document.querySelector('#audience-sections')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/60' : 'bg-transparent'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2.5 group"
              aria-label={`${siteConfig.name} home`}
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            >
              <svg
                width="36" height="36" viewBox="0 0 36 36" fill="none"
                aria-hidden="true"
                className="flex-shrink-0"
              >
                <circle cx="18" cy="18" r="17" fill="#1b3354"/>
                <circle cx="18" cy="18" r="10" fill="none" stroke="#2BB5CD" strokeWidth="1.5"/>
                <circle cx="18" cy="18" r="5.5" fill="#2BB5CD" opacity="0.9"/>
                <circle cx="18" cy="18" r="2.5" fill="white"/>
                <circle cx="15.5" cy="15.5" r="1.2" fill="white" opacity="0.5"/>
              </svg>
              <span
                className={`font-bold text-xl tracking-tight transition-colors ${
                  scrolled ? 'text-primary-900' : 'text-white'
                }`}
              >
                OcuPaws
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {nav.links.map((link) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      scrolled
                        ? isActive
                          ? 'text-primary-600 bg-primary-50'
                          : 'text-primary-700 hover:text-primary-900 hover:bg-slate-100'
                        : isActive
                          ? 'text-white bg-white/15'
                          : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href={nav.cta.href}
                onClick={(e) => { e.preventDefault(); handleNav(nav.cta.href) }}
                className={`hidden sm:inline-flex btn-primary text-sm ${
                  scrolled ? '' : 'bg-white text-primary-700 hover:bg-white/90'
                }`}
              >
                {nav.cta.label}
              </a>

              <button
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  scrolled
                    ? 'text-primary-700 hover:bg-slate-100'
                    : 'text-white hover:bg-white/10'
                }`}
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll progress */}
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-aqua-500 to-aqua-300"
          style={{ transform: 'scaleX(0)' }}
          aria-hidden="true"
        />
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'visible' : 'invisible'
        }`}
        aria-modal="true"
        role="dialog"
        aria-label="Navigation menu"
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-primary-950/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl flex flex-col
            transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between px-6 h-16 border-b border-slate-200">
            <span className="font-bold text-lg text-primary-900">OcuPaws</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg text-primary-600 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1" aria-label="Mobile navigation">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-primary-700 hover:bg-primary-50 hover:text-primary-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="p-6 border-t border-slate-200">
            <a
              href={nav.cta.href}
              onClick={(e) => { e.preventDefault(); handleNav(nav.cta.href) }}
              className="btn-primary w-full justify-center text-sm"
            >
              {nav.cta.label}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
