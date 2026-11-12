import { useState, useRef, type FormEvent } from 'react'
import { Stethoscope, Heart, Briefcase, Newspaper, Send, CheckCircle, MapPin, Mail } from 'lucide-react'
import { contact, siteConfig } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const iconMap = { Stethoscope, Heart, Briefcase, Newspaper }

type FormState = {
  name:         string
  email:        string
  organisation: string
  audience:     string
  message:      string
  consent:      boolean
}

const initial: FormState = {
  name: '', email: '', organisation: '', audience: '', message: '', consent: false,
}

export default function Contact() {
  const [form,      setForm]      = useState<FormState>(initial)
  const [errors,    setErrors]    = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)
  const containerRef = useScrollRevealGroup<HTMLDivElement>()
  const formRef = useRef<HTMLFormElement>(null)

  const validate = (): boolean => {
    const errs: typeof errors = {}
    if (!form.name.trim())    errs.name    = 'Name is required.'
    if (!form.email.trim())   errs.email   = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email.'
    if (!form.audience)       errs.audience = 'Please select your role.'
    if (!form.message.trim()) errs.message = 'Please enter a message.'
    if (!form.consent)        errs.consent = 'Please provide consent to continue.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // Simulate async submission — replace with real endpoint
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSubmitted(true)
  }

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }))

  if (submitted) {
    return (
      <section id="contact" className="section-pad bg-white" aria-labelledby="contact-heading">
        <div className="section-container flex flex-col items-center justify-center min-h-[40vh] text-center">
          <div className="w-16 h-16 rounded-full bg-accent-100 flex items-center justify-center mb-5">
            <CheckCircle size={32} className="text-accent-600" aria-hidden="true" />
          </div>
          <h2 className="section-heading mb-3">{contact.successMessage}</h2>
          <p className="section-subheading max-w-md">
            We've received your message and will respond as soon as possible.
          </p>
          <button
            className="btn-secondary mt-6"
            onClick={() => { setSubmitted(false); setForm(initial) }}
          >
            Send another message
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="section-pad bg-white" aria-labelledby="contact-heading">
      <div className="section-container" ref={containerRef}>
        {/* Intro */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="reveal eyebrow mb-4">{contact.eyebrow}</p>
          <h2 id="contact-heading" className="reveal section-heading mb-5">{contact.heading}</h2>
          <p className="reveal section-subheading">{contact.subtext}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Sidebar */}
          <div className="reveal reveal-left lg:col-span-2 space-y-4">
            <h3 className="font-bold text-primary-900 mb-3">I am a…</h3>
            {contact.paths.map((path) => {
              const Icon = iconMap[path.icon as keyof typeof iconMap]
              return (
                <button
                  key={path.value}
                  type="button"
                  onClick={() => set('audience', path.value)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-200 ${
                    form.audience === path.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-slate-200 bg-slate-50 text-primary-700 hover:border-primary-300 hover:bg-primary-50/50'
                  }`}
                  aria-pressed={form.audience === path.value}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span className="font-medium text-sm">{path.label}</span>
                </button>
              )
            })}

            {/* Contact info */}
            <div className="pt-6 space-y-3">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-800 transition-colors">
                <Mail size={15} aria-hidden="true" />
                {siteConfig.email}
              </a>
              <div className="flex items-start gap-2 text-sm text-primary-600">
                <MapPin size={15} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                {siteConfig.address}
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="reveal reveal-right lg:col-span-3 space-y-5"
            aria-label="Contact form"
          >
            {/* Name */}
            <div>
              <label htmlFor="cf-name" className="block text-sm font-medium text-primary-800 mb-1.5">
                {contact.fields.name.label} <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="cf-name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                aria-required="true"
                aria-describedby={errors.name ? 'cf-name-err' : undefined}
                aria-invalid={!!errors.name}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary-900 bg-slate-50 placeholder-slate-400
                  focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all ${
                  errors.name ? 'border-red-400 bg-red-50' : 'border-slate-300'
                }`}
                placeholder="Your full name"
              />
              {errors.name && <p id="cf-name-err" role="alert" className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="cf-email" className="block text-sm font-medium text-primary-800 mb-1.5">
                {contact.fields.email.label} <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="cf-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                aria-required="true"
                aria-describedby={errors.email ? 'cf-email-err' : undefined}
                aria-invalid={!!errors.email}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary-900 bg-slate-50 placeholder-slate-400
                  focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all ${
                  errors.email ? 'border-red-400 bg-red-50' : 'border-slate-300'
                }`}
                placeholder="you@example.com"
              />
              {errors.email && <p id="cf-email-err" role="alert" className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            {/* Organisation */}
            <div>
              <label htmlFor="cf-org" className="block text-sm font-medium text-primary-800 mb-1.5">
                {contact.fields.organisation.label}
              </label>
              <input
                id="cf-org"
                type="text"
                autoComplete="organization"
                value={form.organisation}
                onChange={(e) => set('organisation', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-primary-900 bg-slate-50 placeholder-slate-400
                  focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all"
                placeholder="Veterinary practice, university, company…"
              />
            </div>

            {/* Audience hidden - handled by sidebar */}
            {errors.audience && (
              <p role="alert" className="text-xs text-red-600 -mt-2">
                {errors.audience}
              </p>
            )}

            {/* Message */}
            <div>
              <label htmlFor="cf-message" className="block text-sm font-medium text-primary-800 mb-1.5">
                {contact.fields.message.label} <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <textarea
                id="cf-message"
                rows={4}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                aria-required="true"
                aria-describedby={errors.message ? 'cf-message-err' : undefined}
                aria-invalid={!!errors.message}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary-900 bg-slate-50 placeholder-slate-400
                  focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all resize-none ${
                  errors.message ? 'border-red-400 bg-red-50' : 'border-slate-300'
                }`}
                placeholder="How can we help you?"
              />
              {errors.message && <p id="cf-message-err" role="alert" className="mt-1 text-xs text-red-600">{errors.message}</p>}
            </div>

            {/* Consent */}
            <div className="flex items-start gap-3">
              <input
                id="cf-consent"
                type="checkbox"
                checked={form.consent}
                onChange={(e) => set('consent', e.target.checked)}
                aria-required="true"
                aria-describedby={errors.consent ? 'cf-consent-err' : undefined}
                aria-invalid={!!errors.consent}
                className="mt-0.5 w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 flex-shrink-0"
              />
              <label htmlFor="cf-consent" className="text-xs text-primary-700/70 leading-relaxed">
                I consent to OcuPaws contacting me about this enquiry and related updates. View our{' '}
                <a href="/privacy" className="text-primary-600 underline hover:text-primary-800">
                  Privacy Policy
                </a>.
              </label>
            </div>
            {errors.consent && <p id="cf-consent-err" role="alert" className="mt-1 text-xs text-red-600">{errors.consent}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/>
                  </svg>
                  Sending…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Send message <Send size={14} aria-hidden="true" />
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
