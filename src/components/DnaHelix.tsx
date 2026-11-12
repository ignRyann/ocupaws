import { useEffect, useRef } from 'react'

// ── Palette (RGB) ─────────────────────────────────────────────────
const COLOURS: [number, number, number][] = [
  [59, 191, 216],   // 0 aqua-400    – strand A
  [119, 216, 234],  // 1 aqua-300    – strand A highlights
  [74, 222, 128],   // 2 accent-400  – strand B
  [45, 158, 199],   // 3 primary-400 – strand B shade
  [216, 244, 249],  // 4 aqua-100    – near-white sparkle
]

// ── Helix geometry ────────────────────────────────────────────────
const TURNS      = 2.4    // full twists along the visible length
const GROOVE     = 2.3    // angular offset between strands (major/minor groove)
const BASE_PAIRS = 26
const TILT       = 0.22   // lean the axis towards the viewer (radians)

interface Particle {
  u: number      // position along the axis (-1..1)
  a: number      // angle around the axis
  r: number      // distance from the axis (1 = backbone)
  size: number
  alpha: number
  c: number      // colour index
}

// Seeded RNG so the helix is identical on every load
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildHelix(density: number): Particle[] {
  const rand = mulberry32(7)
  const twist = (u: number) => u * TURNS * Math.PI
  const ps: Particle[] = []

  // Backbones — each strand is a fuzzy tube of particles
  for (let s = 0; s < 2; s++) {
    for (let i = 0; i < 1500 * density; i++) {
      const u = rand() * 2 - 1
      ps.push({
        u:     u + (rand() - 0.5) * 0.02,
        a:     twist(u) + s * GROOVE + (rand() - 0.5) * 0.16,
        r:     1 + (rand() - 0.5) * 0.2,
        size:  0.6 + rand() ** 3 * 1.8,
        alpha: 0.18 + rand() * 0.3,
        c:     s === 0 ? (rand() < 0.25 ? 1 : 0) : (rand() < 0.3 ? 3 : 2),
      })
    }
  }

  // Base pairs — chords between the strands, with a gap where the bases meet
  for (let k = 0; k < BASE_PAIRS; k++) {
    const u  = -0.94 + (1.88 * (k + 0.5)) / BASE_PAIRS
    const a0 = twist(u), a1 = a0 + GROOVE
    const x0 = Math.cos(a0) * 0.96, z0 = Math.sin(a0) * 0.96
    const x1 = Math.cos(a1) * 0.96, z1 = Math.sin(a1) * 0.96
    const [cA, cB] = k % 3 === 0 ? [4, 2] : [1, 3]
    for (let i = 0; i < 45 * density; i++) {
      const t = rand()
      if (Math.abs(t - 0.5) < 0.04) continue
      const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t
      ps.push({
        u:     u + (rand() - 0.5) * 0.016,
        a:     Math.atan2(z, x),
        r:     Math.hypot(x, z) + (rand() - 0.5) * 0.06,
        size:  0.6 + rand() * 1.1,
        alpha: 0.35 + rand() * 0.35,
        c:     t < 0.5 ? cA : cB,
      })
    }
  }

  // Loose particles drifting around the helix
  for (let i = 0; i < 260 * density; i++) {
    ps.push({
      u:     rand() * 2.3 - 1.15,
      a:     rand() * Math.PI * 2,
      r:     1.3 + rand() * 1.4,
      size:  0.3 + rand() * 0.9,
      alpha: 0.1 + rand() * 0.3,
      c:     Math.floor(rand() * COLOURS.length),
    })
  }
  return ps
}

// Pre-rendered glow sprite per colour: white-hot core, coloured halo
function makeSprite([r, g, b]: [number, number, number]) {
  const s = document.createElement('canvas')
  s.width = s.height = 64
  const c = s.getContext('2d')
  if (!c) return s
  const grad = c.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0,    'rgba(255,255,255,1)')
  grad.addColorStop(0.12, `rgba(${r},${g},${b},1)`)
  grad.addColorStop(0.3,  `rgba(${r},${g},${b},0.35)`)
  grad.addColorStop(1,    `rgba(${r},${g},${b},0)`)
  c.fillStyle = grad
  c.fillRect(0, 0, 64, 64)
  return s
}

function drawHelix(
  ctx: CanvasRenderingContext2D, ps: Particle[], sprites: HTMLCanvasElement[],
  W: number, H: number, phase: number,
) {
  ctx.clearRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'lighter'   // additive — order independent, no depth sort needed

  const R = Math.min(W * 0.2, H * 0.15)
  const half = H * 0.42
  const focal = H * 1.6
  const ct = Math.cos(TILT), st = Math.sin(TILT)

  for (const p of ps) {
    const ang = p.a + phase
    const x  = p.r * Math.cos(ang) * R
    const z0 = p.r * Math.sin(ang) * R
    const y0 = p.u * half
    const y  = y0 * ct - z0 * st
    const z  = y0 * st + z0 * ct
    const s  = focal / (focal + z)
    const near = Math.max(0, Math.min(1, 0.5 - z0 / (2.4 * R)))   // 1 = front of the helix
    const h = p.size * R * 0.055 * s * (0.7 + 0.6 * near)
    ctx.globalAlpha = p.alpha * (0.25 + 0.75 * near)
    ctx.drawImage(sprites[p.c], W / 2 + x * s - h, H / 2 + y * s - h, h * 2, h * 2)
  }

  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'
}

// ── Background copies (static renders, transformed on scroll) ────
interface Layer {
  left: string; top: string; w: number
  rot0: number; rot: number      // start angle, degrees added over the hero scroll
  scale: number                  // scale reached at the end of the hero scroll
  opacity: number; blur: number
  phase: number                  // which twist of the helix this copy shows
  depth: number                  // parallax px over the hero scroll
}

const LAYERS: Layer[] = [
  { left: '4%',  top: '6%',  w: 200, rot0: -35, rot: -40, scale: 0.8, opacity: 0.30, blur: 1.5, phase: 0.6, depth: 60 },
  { left: '36%', top: '64%', w: 150, rot0: 60,  rot: 55,  scale: 1.3, opacity: 0.22, blur: 3,   phase: 2.0, depth: 140 },
  { left: '-6%', top: '52%', w: 300, rot0: 25,  rot: -30, scale: 1.1, opacity: 0.16, blur: 5,   phase: 3.1, depth: 220 },
  { left: '50%', top: '2%',  w: 120, rot0: -70, rot: 80,  scale: 0.7, opacity: 0.30, blur: 1,   phase: 4.2, depth: 40 },
  { left: '88%', top: '68%', w: 190, rot0: 10,  rot: -60, scale: 1.2, opacity: 0.22, blur: 2.5, phase: 5.0, depth: 180 },
]

const mainTransform = (progress: number, mx: number, my: number) =>
  `perspective(1200px) translate3d(0, ${-progress * 80}px, 0) rotateX(${my}deg) rotateY(${mx}deg) ` +
  `rotate(${-24 + progress * 60}deg) scale(${1 + progress * 0.15})`

const layerTransform = (l: Layer, progress: number) =>
  `translate3d(0, ${-progress * l.depth}px, 0) rotate(${l.rot0 + progress * l.rot}deg) scale(${1 + progress * (l.scale - 1)})`

// ── Component ─────────────────────────────────────────────────────
// Its parent element must cover the hero section: scroll progress
// is measured from its parent element.
export default function DnaHelix() {
  const sceneRef  = useRef<HTMLDivElement>(null)
  const wrapRef   = useRef<HTMLDivElement>(null)
  const mainRef   = useRef<HTMLCanvasElement>(null)
  const layerRefs = useRef<(HTMLCanvasElement | null)[]>([])

  useEffect(() => {
    const scene = sceneRef.current, wrap = wrapRef.current, main = mainRef.current
    const ctx = main?.getContext('2d')
    const section = scene?.parentElement
    if (!scene || !wrap || !main || !ctx || !section) return

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const coarse  = window.matchMedia?.('(pointer: coarse)').matches ?? false
    const particles = buildHelix(window.innerWidth < 768 ? 0.55 : 1)
    const sprites = COLOURS.map(makeSprite)

    const fit = (c: HTMLCanvasElement) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      c.width  = Math.round(c.clientWidth * dpr)
      c.height = Math.round(c.clientHeight * dpr)
      const cx = c.getContext('2d')
      cx?.setTransform(dpr, 0, 0, dpr, 0, 0)
      return cx
    }

    const measure = () => {
      const r = section.getBoundingClientRect()
      return Math.max(0, Math.min(1, -r.top / r.height))
    }

    let target = measure(), progress = target
    let mx = 0, my = 0, tmx = 0, tmy = 0
    let spin = 0, raf = 0, last = performance.now()

    const render = () => {
      drawHelix(ctx, particles, sprites, main.clientWidth, main.clientHeight, spin + progress * Math.PI * 2.5)
      wrap.style.transform = mainTransform(progress, mx, my)
      LAYERS.forEach((l, i) => {
        const c = layerRefs.current[i]
        if (c) c.style.transform = layerTransform(l, progress)
      })
    }

    const resize = () => {
      fit(main)
      layerRefs.current.forEach((c, i) => {
        const lctx = c && fit(c)
        if (c && lctx) drawHelix(lctx, particles, sprites, c.clientWidth, c.clientHeight, LAYERS[i].phase)
      })
      target = measure()
      render()
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(now - last, 50); last = now
      spin += dt * 0.00012                     // slow idle twist
      progress += (target - progress) * 0.08   // lagged "scrub" towards scroll position
      mx += (tmx - mx) * 0.06
      my += (tmy - my) * 0.06
      render()
    }

    const start = () => { if (!raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(tick) } }
    const stop  = () => { cancelAnimationFrame(raf); raf = 0 }

    const onScroll = () => {
      target = measure()
      if (reduced) { progress = target; render() }
    }
    const onMouse = (e: MouseEvent) => {
      tmx = (e.clientX / window.innerWidth - 0.5) * 10
      tmy = -(e.clientY / window.innerHeight - 0.5) * 6
    }

    // Only animate while the hero is on screen
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    io.observe(scene)

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    if (!coarse && !reduced) window.addEventListener('mousemove', onMouse)

    return () => {
      stop()
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return (
    <div ref={sceneRef} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {LAYERS.map((l, i) => (
        <canvas
          key={i}
          ref={(el) => { layerRefs.current[i] = el }}
          className="absolute"
          style={{
            left: l.left, top: l.top, width: l.w, height: (l.w * 4) / 3,
            opacity: l.opacity, filter: `blur(${l.blur}px)`, transform: layerTransform(l, 0),
          }}
        />
      ))}

      <div className="absolute inset-y-0 right-0 w-full lg:w-1/2 flex items-center justify-center opacity-40 lg:opacity-100">
        <div
          ref={wrapRef}
          className="w-[min(85vw,560px,62vh)] aspect-[3/4]"
          style={{ transform: mainTransform(0, 0, 0) }}
        >
          <canvas ref={mainRef} className="w-full h-full" />
        </div>
      </div>
    </div>
  )
}
