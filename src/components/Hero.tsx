import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { hero } from '../content/config'
import eyeScanVideo from '../resources/eye-scan.mov'
import { scrollToTarget } from '../lib/smoothScroll'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120)
    return () => clearTimeout(t)
  }, [])

  // Keep the background video playing. Browsers pause muted autoplay video when
  // the tab is hidden or the element scrolls off-screen, and iOS Low Power Mode
  // blocks autoplay outright, so resume it whenever it stops and retry on the
  // first user gesture.
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true   // React doesn't reliably set the muted attribute, which autoplay needs

    const play = () => {
      if (video.paused && document.visibilityState === 'visible') {
        video.play().catch(() => {})
      }
    }
    const onVisibility = () => play()
    const events = ['pause', 'canplay', 'stalled', 'suspend'] as const
    const gestures = ['touchstart', 'pointerdown', 'keydown', 'scroll'] as const

    play()
    events.forEach((e) => video.addEventListener(e, play))
    gestures.forEach((e) => window.addEventListener(e, play, { passive: true }))
    document.addEventListener('visibilitychange', onVisibility)
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) play() })
    observer.observe(video)

    return () => {
      events.forEach((e) => video.removeEventListener(e, play))
      gestures.forEach((e) => window.removeEventListener(e, play))
      document.removeEventListener('visibilitychange', onVisibility)
      observer.disconnect()
    }
  }, [])

  const lines = hero.headline.split('\n')

  // Scroll-linked exit: the eye pushes in and dims while the copy lifts away
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const videoScale   = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const videoOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25])
  const copyY        = useTransform(scrollYProgress, [0, 1], [0, -120])
  const copyOpacity  = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-svh flex items-end lg:items-center bg-black overflow-hidden"
      aria-label="Hero"
    >
      {/* Eye-scan video — across the top on small screens, anchored right from lg up */}
      <div
        className="absolute inset-0"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 1.2s ease-out 0.3s' }}
        aria-hidden="true"
      >
        <motion.video
          className="absolute top-0 right-0 w-full h-[55svh] md:h-[60svh] lg:h-full lg:w-[65%] object-cover"
          style={reduceMotion ? undefined : { scale: videoScale, opacity: videoOpacity }}
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src={eyeScanVideo} type="video/mp4" />
        </motion.video>
        <div className="absolute inset-0 bg-black/30" />
        {/* Fade into black: downwards on small screens, leftwards from lg up */}
        <div className="absolute inset-x-0 top-0 h-[55svh] md:h-[60svh] bg-gradient-to-b from-transparent from-40% to-black lg:hidden" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-black from-35% via-black/70 via-50% to-transparent to-75%" />
        {/* Dissolve the bottom edge into the black of the next section */}
        <div className="absolute inset-x-0 bottom-0 h-48 hidden lg:block bg-gradient-to-t from-black to-transparent" />
      </div>

      <motion.div
        className="section-container relative z-10 pt-[42svh] pb-16 md:pt-[48svh] md:pb-24 lg:py-40 w-full"
        style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Copy */}
          <div
            className="max-w-2xl"
            style={{
              opacity:   visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(28px)',
              transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
            }}
          >
            {/* Headline */}
            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-normal text-white leading-[0.98] tracking-[-0.02em] mb-6 md:mb-8">
              {lines.map((line, i) => (
                <span
                  key={i}
                  className="block"
                  style={{
                    opacity:   visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(16px)',
                    transition: `opacity 0.7s ease-out ${0.1 + i * 0.12}s, transform 0.7s ease-out ${0.1 + i * 0.12}s`,
                  }}
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* Subheading */}
            <p
              className="text-base sm:text-lg md:text-xl text-white/70 leading-relaxed mb-8 md:mb-10 max-w-xl"
              style={{
                opacity:   visible ? 1 : 0,
                transition: 'opacity 0.7s ease-out 0.5s',
              }}
            >
              {hero.subheading}
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 "
              style={{
                opacity:   visible ? 1 : 0,
                transition: 'opacity 0.7s ease-out 0.65s',
              }}
            >
              {hero.cta.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToTarget(cta.href)
                  }}
                  className={
                    cta.variant === 'primary'
                      ? 'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-aqua-400 text-cobalt-950 font-semibold text-sm hover:bg-aqua-300 transition-colors duration-200'
                      : 'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 text-white font-semibold text-sm hover:bg-white/20 border border-white/20 transition-all duration-200'
                  }
                >
                  {cta.label}
                  {cta.variant === 'primary' && <ArrowRight size={16} />}
                </a>
              ))}
            </div>

          </div>

        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        style={{
          opacity:   visible ? 0.5 : 0,
          transition: 'opacity 1s ease-out 1.2s',
        }}
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}
