import { ArrowRight } from 'lucide-react'
import { news } from '../content/config'
import { useScrollRevealGroup } from '../hooks/useScrollReveal'

const categoryColor: Record<string, string> = {
  Research:    'bg-primary-50 text-primary-700',
  Partnership: 'bg-aqua-50 text-aqua-700',
  Conference:  'bg-accent-50 text-accent-700',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function News() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>()

  return (
    <section id="news" className="section-pad bg-warm-50" aria-labelledby="news-heading">
      <div className="section-container" ref={containerRef}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="reveal eyebrow mb-3">{news.eyebrow}</p>
            <h2 id="news-heading" className="reveal section-heading">{news.heading}</h2>
          </div>
          <a
            href="#"
            className="reveal btn-secondary text-sm flex-shrink-0"
            aria-label="View all news"
          >
            View all
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.articles.map((article, i) => (
            <a
              key={i}
              href={article.href}
              className="reveal group card-base flex flex-col"
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              {/* Category + date */}
              <div className="flex items-center gap-2 mb-4">
                <span className={`badge ${categoryColor[article.category] ?? 'bg-warm-100 text-warm-700'}`}>
                  {article.category}
                </span>
                <time
                  dateTime={article.date}
                  className="text-xs text-primary-500 ml-auto"
                >
                  {formatDate(article.date)}
                </time>
              </div>

              <h3 className="font-bold text-primary-900 text-base leading-snug mb-3 group-hover:text-primary-600 transition-colors flex-1">
                {article.title}
              </h3>
              <p className="text-primary-700/60 text-sm leading-relaxed mb-4">{article.excerpt}</p>

              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 group-hover:gap-2 transition-all">
                Read more <ArrowRight size={12} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <p className="reveal mt-6 text-center placeholder-notice">
          Article content marked [PLACEHOLDER] should be replaced with real news before launch.
        </p>
      </div>
    </section>
  )
}
