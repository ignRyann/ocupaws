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
      <div className="relative flex flex-col flex-1 px-4 pt-4 pb-5 text-primary-900 transition-colors duration-[250ms] group-hover:text-white">
        <p className="text-lg font-semibold leading-tight">{member.name}</p>
        <p className="mt-1 text-sm text-aqua-700 transition-colors duration-[250ms] group-hover:text-aqua-300">
          {member.role}
        </p>
        <div className="mt-auto pt-5">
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
    <section id="about" className="section-pad bg-white" aria-labelledby="about-heading">
      <div className="section-container" ref={containerRef}>
        {/* About us */}
        <div className="section-grid">
          <h2 id="about-heading" className="reveal section-heading">{about.heading}</h2>
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`reveal leading-relaxed max-w-[62ch] ${
                  i === 0 ? 'text-xl md:text-2xl font-heading text-primary-900' : 'text-primary-700/75'
                }`}
              >
                {p}
              </p>
            ))}

            {/* Partner logos */}
            <div className="reveal pt-8">
              <p className="text-sm text-primary-700/60 mb-5">{about.logosHeading}</p>
              <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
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
        </div>

        {/* Team grid */}
        <h3 className="reveal font-heading text-3xl md:text-4xl text-primary-900 mt-24 md:mt-28 mb-10">
          {about.membersHeading}
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-8 lg:gap-x-6">
          {about.members.map((member) => (
            <div key={member.name} className="reveal">
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
