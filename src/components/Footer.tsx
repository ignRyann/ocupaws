import { Linkedin, Twitter, Mail } from 'lucide-react'
import { footer, siteConfig, nav } from '../content/config'

export default function Footer() {
  const year = new Date().getFullYear()

  const handleNav = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-primary-950 text-white" role="contentinfo">
      {/* Main footer */}
      <div className="section-container py-14">
        <div className="grid md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="17" fill="#0D5F78"/>
                <circle cx="18" cy="18" r="10" fill="none" stroke="#2BB5CD" strokeWidth="1.5"/>
                <circle cx="18" cy="18" r="5.5" fill="#2BB5CD" opacity="0.9"/>
                <circle cx="18" cy="18" r="2.5" fill="white"/>
              </svg>
              <span className="font-bold text-lg tracking-tight text-white">OcuPaws</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-xs">{footer.tagline}</p>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label="OcuPaws on LinkedIn"
              >
                <Linkedin size={15} aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label="OcuPaws on X / Twitter"
              >
                <Twitter size={15} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label={`Email OcuPaws at ${siteConfig.email}`}
              >
                <Mail size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">Navigate</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5">
                {nav.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                      className="text-white/50 text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">Contact</h3>
            <address className="not-italic space-y-2.5">
              <p className="text-white/50 text-sm">{siteConfig.address}</p>
              <a href={`mailto:${siteConfig.email}`} className="block text-white/50 text-sm hover:text-white transition-colors">
                {siteConfig.email}
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-white/8">
        <div className="section-container py-6">
          <p className="text-white/30 text-xs leading-relaxed max-w-4xl">
            <strong className="font-medium text-white/50">Disclaimer:</strong>{' '}
            {footer.disclaimer}
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="section-container py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {year} OcuPaws. All rights reserved.
          </p>
          <div className="flex gap-4">
            {footer.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/30 text-xs hover:text-white/60 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
