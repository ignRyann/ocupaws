import { useEffect, useRef } from 'react'

// ── Orb definitions ───────────────────────────────────────────────
interface OrbDef {
  bx: number; by: number               // base position (0-1)
  driftX: number; driftY: number       // drift amplitude
  phaseX: number; phaseY: number
  speedX: number; speedY: number
  radius: number                        // fraction of min(W,H)
  r: number; g: number; b: number      // primary colour
  hr: number; hg: number; hb: number   // highlight (lighter) colour
  wobble: number                        // wobble speed
}

const ORBS: OrbDef[] = [
  // Large aqua — left-centre
  { bx:0.22, by:0.45, driftX:0.11, driftY:0.10, phaseX:0.0, phaseY:0.5, speedX:0.00018, speedY:0.00014, radius:0.22, r:43, g:181, b:205, hr:140, hg:230, hb:245, wobble:0.00025 },
  // Large teal — right
  { bx:0.75, by:0.52, driftX:0.10, driftY:0.13, phaseX:2.1, phaseY:1.4, speedX:0.00015, speedY:0.00019, radius:0.25, r:13, g:95,  b:120, hr:60,  hg:180, hb:210, wobble:0.00019 },
  // Medium cyan — top-centre
  { bx:0.52, by:0.14, driftX:0.14, driftY:0.08, phaseX:4.2, phaseY:2.9, speedX:0.00022, speedY:0.00016, radius:0.15, r:77, g:208, b:232, hr:180, hg:240, hb:255, wobble:0.00031 },
  // Small green — bottom-right
  { bx:0.82, by:0.80, driftX:0.08, driftY:0.11, phaseX:1.1, phaseY:4.1, speedX:0.00013, speedY:0.00017, radius:0.13, r:22, g:163, b:74,  hr:80,  hg:220, hb:140, wobble:0.00028 },
]

// Pre-defined orbital particle offsets (12 per orb, deterministic)
const ORBITALS = Array.from({ length: 12 }, (_, i) => ({
  angleOff: (i / 12) * Math.PI * 2,
  distFrac: 0.86 + (i % 4) * 0.055,
  size:     [2.2, 1.4, 2.8, 1.0, 2.0, 1.6, 2.6, 1.2, 2.4, 1.0, 1.8, 2.0][i],
  speed:    0.00040 + (i % 3) * 0.00015,
}))

function drawOrb(ctx: CanvasRenderingContext2D, o: OrbDef, t: number, W: number, H: number) {
  const cx = (o.bx + Math.sin(o.phaseX + t * o.speedX) * o.driftX) * W
  const cy = (o.by + Math.cos(o.phaseY + t * o.speedY) * o.driftY) * H
  const R  = o.radius * Math.min(W, H)

  // ── 1. Soft outer aura ─────────────────────────────────────────
  const aura = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R * 3.0)
  aura.addColorStop(0,   `rgba(${o.r},${o.g},${o.b},0.18)`)
  aura.addColorStop(0.5, `rgba(${o.r},${o.g},${o.b},0.08)`)
  aura.addColorStop(1,   `rgba(${o.r},${o.g},${o.b},0)`)
  ctx.beginPath(); ctx.arc(cx, cy, R * 3.0, 0, Math.PI * 2)
  ctx.fillStyle = aura; ctx.fill()

  // ── 2. Wobbly clipping shape ───────────────────────────────────
  ctx.save()
  ctx.beginPath()
  const pts = 72
  for (let i = 0; i <= pts; i++) {
    const a = (i / pts) * Math.PI * 2
    const w = R * (
      1
      + 0.065 * Math.sin(3 * a + t * o.wobble)
      + 0.040 * Math.sin(5 * a + t * o.wobble * 1.37)
      + 0.022 * Math.sin(7 * a - t * o.wobble * 0.83)
      + 0.014 * Math.sin(11 * a + t * o.wobble * 0.61)
    )
    const x = cx + w * Math.cos(a), y = cy + w * Math.sin(a)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.clip()

  // ── 2a. Base interior gradient ─────────────────────────────────
  const base = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.08)
  base.addColorStop(0,    `rgba(${o.hr},${o.hg},${o.hb},0.95)`)
  base.addColorStop(0.30, `rgba(${o.r}, ${o.g}, ${o.b}, 0.80)`)
  base.addColorStop(0.65, `rgba(${Math.round(o.r*.55)},${Math.round(o.g*.55)},${Math.round(o.b*.55)},0.65)`)
  base.addColorStop(1,    `rgba(${Math.round(o.r*.25)},${Math.round(o.g*.25)},${Math.round(o.b*.25)},0.50)`)
  ctx.fillStyle = base
  ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4)

  // ── 2b. Internal turbulence blob A ─────────────────────────────
  const b1x = cx - R*0.25 + Math.sin(t * o.wobble * 2.3) * R * 0.18
  const b1y = cy + R*0.18 + Math.cos(t * o.wobble * 1.8) * R * 0.14
  const tb1 = ctx.createRadialGradient(b1x, b1y, 0, b1x, b1y, R * 0.65)
  tb1.addColorStop(0, `rgba(${o.r},${o.g},${o.b},0.45)`)
  tb1.addColorStop(1, `rgba(${o.r},${o.g},${o.b},0)`)
  ctx.fillStyle = tb1
  ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4)

  // ── 2c. Internal turbulence blob B ─────────────────────────────
  const b2x = cx + R*0.20 + Math.cos(t * o.wobble * 1.6) * R * 0.20
  const b2y = cy - R*0.22 + Math.sin(t * o.wobble * 2.0) * R * 0.12
  const tb2 = ctx.createRadialGradient(b2x, b2y, 0, b2x, b2y, R * 0.50)
  tb2.addColorStop(0, `rgba(${o.hr},${o.hg},${o.hb},0.35)`)
  tb2.addColorStop(1, `rgba(${o.hr},${o.hg},${o.hb},0)`)
  ctx.fillStyle = tb2
  ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4)

  // ── 2d. Specular highlight (glass ball top-left catch-light) ───
  const sx = cx - R * 0.30, sy = cy - R * 0.30
  const spec = ctx.createRadialGradient(sx, sy, 0, sx, sy, R * 0.42)
  spec.addColorStop(0,    'rgba(255,255,255,0.72)')
  spec.addColorStop(0.35, 'rgba(255,255,255,0.22)')
  spec.addColorStop(1,    'rgba(255,255,255,0)')
  ctx.fillStyle = spec
  ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4)

  // ── 2e. Secondary soft highlight (bottom-right, dimmer) ────────
  const sx2 = cx + R * 0.32, sy2 = cy + R * 0.32
  const spec2 = ctx.createRadialGradient(sx2, sy2, 0, sx2, sy2, R * 0.28)
  spec2.addColorStop(0, 'rgba(255,255,255,0.18)')
  spec2.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = spec2
  ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4)

  // ── 2f. Rim lighting (bright edge ring) ───────────────────────
  const rim = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.08)
  rim.addColorStop(0,    `rgba(${o.hr},${o.hg},${o.hb},0)`)
  rim.addColorStop(0.65, `rgba(${o.hr},${o.hg},${o.hb},0.20)`)
  rim.addColorStop(1,    `rgba(${o.hr},${o.hg},${o.hb},0.55)`)
  ctx.fillStyle = rim
  ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4)

  ctx.restore()  // release clip

  // ── 3. Orbital surface particles ──────────────────────────────
  for (const orb of ORBITALS) {
    const angle = orb.angleOff + t * orb.speed
    const dist  = R * orb.distFrac
    const px = cx + dist * Math.cos(angle)
    const py = cy + dist * Math.sin(angle)
    const ps = orb.size

    const pg = ctx.createRadialGradient(px, py, 0, px, py, ps * 4)
    pg.addColorStop(0,   `rgba(${o.hr},${o.hg},${o.hb},0.90)`)
    pg.addColorStop(0.3, `rgba(${o.hr},${o.hg},${o.hb},0.35)`)
    pg.addColorStop(1,   `rgba(${o.hr},${o.hg},${o.hb},0)`)
    ctx.beginPath(); ctx.arc(px, py, ps * 4, 0, Math.PI * 2)
    ctx.fillStyle = pg; ctx.fill()

    ctx.beginPath(); ctx.arc(px, py, ps, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${o.hr},${o.hg},${o.hb},0.95)`
    ctx.fill()
  }
}

// ── Dust particles (background stars) ────────────────────────────
interface Dust { x: number; y: number; vx: number; vy: number; size: number; a: number; r: number; g: number; b: number }
const DUST_COLS: [number,number,number][] = [[43,181,205],[77,208,232],[13,95,120],[255,255,255],[22,163,74]]

function makeDust(W: number, H: number, n: number): Dust[] {
  return Array.from({ length: n }, () => {
    const [r,g,b] = DUST_COLS[Math.floor(Math.random() * DUST_COLS.length)]
    return { x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.22, vy:(Math.random()-.5)*.22, size:Math.random()*1.3+.3, a:Math.random()*.4+.15, r, g, b }
  })
}

// ── Component ─────────────────────────────────────────────────────
export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    let raf: number
    let t = 0
    let scrollY = window.scrollY, lastSY = scrollY
    let dust: Dust[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      const W = canvas.clientWidth, H = canvas.clientHeight
      canvas.width  = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dust = makeDust(W, H, Math.min(55, Math.floor(W * H / 14000)))
    }
    resize()
    window.addEventListener('resize', resize)

    const onScroll = () => { scrollY = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })

    let last = performance.now()

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      const dt = Math.min(now - last, 32); last = now
      const scroll = scrollY - lastSY; lastSY = scrollY
      t += dt + scroll * 6   // scroll accelerates time

      const W = canvas.clientWidth, H = canvas.clientHeight

      // Background
      ctx.clearRect(0, 0, W, H)
      const bg = ctx.createLinearGradient(0, 0, W * 0.7, H)
      bg.addColorStop(0,   '#050f17')
      bg.addColorStop(0.5, '#071e2b')
      bg.addColorStop(1,   '#091a24')
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H)

      // Dust stars
      ctx.globalCompositeOperation = 'screen'
      for (const d of dust) {
        d.x += d.vx; d.y += d.vy
        if (d.x < 0) d.x += W; if (d.x > W) d.x -= W
        if (d.y < 0) d.y += H; if (d.y > H) d.y -= H
        const grd = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.size * 4)
        grd.addColorStop(0, `rgba(${d.r},${d.g},${d.b},${d.a * .7})`)
        grd.addColorStop(1, `rgba(${d.r},${d.g},${d.b},0)`)
        ctx.beginPath(); ctx.arc(d.x, d.y, d.size * 4, 0, Math.PI * 2)
        ctx.fillStyle = grd; ctx.fill()
        ctx.beginPath(); ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${d.r},${d.g},${d.b},${d.a})`; ctx.fill()
      }

      // Complex orbs
      for (const o of ORBS) drawOrb(ctx, o, t, W, H)

      ctx.globalCompositeOperation = 'source-over'
      void dt
    }

    draw(performance.now())

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
