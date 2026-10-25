import { User } from 'lucide-react'
import { team } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

export default function Team() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="about" className="section-pad bg-white" aria-labelledby="about-heading">
      <div className="section-container" ref={containerRef}>
        {/* Mission */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="reveal eyebrow mb-4">{team.eyebrow}</p>
          <h2 id="about-heading" className="reveal section-heading mb-5">{team.heading}</h2>
          <p className="reveal section-subheading">{team.mission}</p>
        </div>

        {/* Story */}
        <div className="reveal max-w-2xl mx-auto mb-16 bg-warm-50 border border-warm-200 rounded-2xl p-8">
          <h3 className="font-bold text-primary-900 mb-3 text-base">Our story</h3>
          <p className="text-primary-700/70 text-sm leading-relaxed">{team.story}</p>
        </div>

        {/* Team grid */}
        <h3 className="reveal font-bold text-2xl text-primary-900 text-center mb-8">
          Leadership &amp; scientific advisors
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.members.map((member, i) => (
            <div
              key={i}
              className="reveal flex flex-col items-center text-center p-6 rounded-2xl bg-warm-50 border border-warm-200"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Avatar placeholder */}
              <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mb-4 border-2 border-white shadow-sm">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <User size={32} className="text-primary-400" aria-hidden="true" />
                )}
              </div>
              <p className="font-bold text-primary-900 text-sm mb-0.5 leading-snug">{member.name}</p>
              <p className="text-aqua-600 text-xs font-medium mb-3">{member.role}</p>
              <p className="text-primary-700/60 text-xs leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>

        {team.advisors && (
          <div className="reveal mt-8 max-w-2xl mx-auto text-center">
            <p className="placeholder-notice">{team.advisors}</p>
          </div>
        )}
      </div>
    </section>
  )
}
