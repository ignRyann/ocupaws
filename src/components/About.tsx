import { User } from 'lucide-react'
import { about } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'
import LinkedInLogo from './ui/LinkedInLogo'

type Member = (typeof about.members)[number]

function MemberCard({ member }: { member: Member }) {
  const body = (
    <div className="corner-cut relative flex flex-col h-full bg-slate-100 overflow-hidden
      transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-translate-y-2">
      {/* Navy wash that fades in on hover */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary-800 to-primary-950 opacity-0
          transition-opacity duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* Photo */}
      <div className="relative aspect-square overflow-hidden bg-primary-100">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <User size={72} strokeWidth={1.25} className="text-primary-300" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Name, role, LinkedIn */}
      <div className="relative flex flex-col flex-1 px-5 pt-5 pb-6 text-primary-900 transition-colors duration-[250ms] group-hover:text-white">
        <p className="text-xl font-light leading-tight">{member.name}</p>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.15em] text-aqua-600 transition-colors duration-[250ms] group-hover:text-aqua-300">
          {member.role}
        </p>
        <div className="mt-auto pt-8">
          <LinkedInLogo className={`w-[18px] h-[18px] ${member.linkedin ? '' : 'opacity-30'}`} />
        </div>
      </div>
    </div>
  )

  return member.linkedin ? (
    <a
      href={member.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full rounded-sm focus-visible:outline-offset-4"
      aria-label={`${member.name} on LinkedIn`}
    >
      {body}
    </a>
  ) : (
    <div className="h-full">{body}</div>
  )
}

export default function About() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="about" className="section-pad bg-mist" aria-labelledby="about-heading">
      <div className="section-container" ref={containerRef}>
        {/* Team grid */}
        <h2 className="reveal font-light text-3xl md:text-4xl text-primary-900 mb-10">
          {about.membersHeading}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {about.members.map((member) => (
            <div key={member.name} className="reveal reveal-zoom">
              <MemberCard member={member} />
            </div>
          ))}
        </div>

        {/* About us */}
        <div className="grid lg:grid-cols-[2fr_3fr] gap-8 lg:gap-16 mt-20">
          <div className="reveal reveal-left">
            <p className="eyebrow mb-4">{about.eyebrow}</p>
            <h2 id="about-heading" className="section-heading">{about.heading}</h2>
          </div>
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`reveal reveal-right leading-relaxed ${
                  i === 0 ? 'text-lg md:text-xl text-primary-900' : 'text-primary-700/70'
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Partner logos */}
        <div className="reveal mt-16 rounded-3xl bg-white border border-slate-200 px-6 py-8 md:px-10">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 mb-6">
            {about.logosHeading}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {about.logos.map((logo) => (
              <li key={logo.alt}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  style={{ height: logo.height }}
                  className="w-auto max-w-[80vw] object-contain"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
