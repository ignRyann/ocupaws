import { useState } from 'react'
import { Play } from 'lucide-react'

// Shows the video thumbnail and only loads YouTube's player once clicked,
// keeping the page light and avoiding YouTube cookies until then.
export default function YouTubeEmbed({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`relative aspect-video overflow-hidden rounded-2xl bg-primary-950 shadow-card-hover ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 w-full h-full"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-primary-950/10 to-transparent" aria-hidden="true" />
          <span
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-aqua-500 text-white flex items-center justify-center shadow-glow
              transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <Play size={26} className="ml-1" fill="currentColor" />
          </span>
          <span className="absolute left-4 bottom-3 text-sm font-semibold text-white">{title}</span>
        </button>
      )}
    </div>
  )
}
