import { useEffect, useRef } from 'react'

const STAGGER     = 90   // ms between elements that enter the viewport together
const MAX_STAGGER = 6    // cap so long batches don't keep the last item waiting

function reveal(el: HTMLElement, delay: number) {
  el.style.setProperty('--reveal-delay', `${delay}ms`)
  el.classList.add('visible', 'revealing')
  // Drop the slow reveal transition once it has played so hover effects stay snappy
  setTimeout(() => {
    el.classList.remove('revealing')
    el.style.removeProperty('--reveal-delay')
  }, delay + 1000)
}

export function useScrollReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal(el, 0)
          observer.disconnect()
        }
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return ref
}

export function useScrollRevealGroup<T extends HTMLElement>(threshold = 0.08) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Cascade whatever arrives together, in document order
        const entering = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))

        entering.forEach((el, i) => {
          reveal(el, Math.min(i, MAX_STAGGER) * STAGGER)
          observer.unobserve(el)
        })
      },
      { threshold, rootMargin: '0px 0px -60px 0px' },
    )

    const watch = () =>
      container.querySelectorAll<HTMLElement>('.reveal:not(.visible)').forEach((el) => observer.observe(el))

    // Also pick up elements mounted later, e.g. when a tab switches
    const mutations = new MutationObserver(watch)
    mutations.observe(container, { childList: true, subtree: true })
    watch()

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [threshold])

  return ref
}
