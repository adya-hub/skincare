'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Panel data ───────────────────────────────────────────────────────────────
const PANELS = [
  {
    id: 'panel-1',
    tag: 'Dermatologist Formulated',
    heading: ['Skin', 'Rejuvenating', 'Face Wash'],
    body: 'Clinically proven skin rejuvenation. Visible results in 4 weeks.',
    cta: true,
    badges: ['✓ Cruelty Free', '✓ No Parabens', '✓ pH Balanced'],
  },
  {
    id: 'panel-2',
    tag: 'The Formula',
    heading: ['4 Active', 'Ingredients'],
    ingredients: [
      { name: 'Glycolic Acid', role: 'AHA Exfoliant' },
      { name: 'Salicylic Acid', role: 'Pore Cleanser' },
      { name: 'Green Tea Extract', role: 'Antioxidant' },
      { name: 'Vitamin E Acetate', role: 'Nourishment' },
    ],
  },
  {
    id: 'panel-3',
    tag: 'Clinical Results',
    heading: ['Visible in', '4 Weeks'],
    stats: [
      { stat: '94%', label: 'reported clearer skin' },
      { stat: '89%', label: 'noticed reduced pores' },
      { stat: '97%', label: 'saw improved glow' },
    ],
  },
  {
    id: 'panel-4',
    tag: 'The Science',
    heading: ['pH Balanced', 'Formula'],
    points: [
      'Dermatologist tested and approved',
      'Safe for daily use',
      'Non-comedogenic formula',
      'Free from parabens and sulfates',
    ],
  },
  {
    id: 'panel-5',
    tag: 'KYNARAA',
    heading: ['Start Your', 'Skin Journey'],
    finalCta: true,
  },
] as const

const TOTAL_FRAMES = 192
const FRAME_PATH = (n: number) =>
  `/frames/ezgif-frame-${String(n).padStart(3, '0')}.jpg`

export default function HeroVertical() {
  const sectionRef   = useRef<HTMLElement>(null)
  const canvasRef    = useRef<HTMLCanvasElement>(null)
  const panelRefs    = useRef<HTMLDivElement[]>([])
  
  const frameIndexRef = useRef(0)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const framesLoadedRef = useRef(false)

  const drawFrameOnCanvas = (canvas: HTMLCanvasElement | null, index: number) => {
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    const safeIndex = Math.max(0, Math.min(index, TOTAL_FRAMES - 1))
    const img = imagesRef.current[safeIndex]
    
    if (!img || !img.complete || !img.naturalWidth) return
    
    const cw = canvas.width
    const ch = canvas.height
    if (cw === 0 || ch === 0) return
    
    const ca = cw / ch
    const ia = img.naturalWidth / img.naturalHeight
    
    let dw, dh, dx, dy
    if (ia > ca) {
      dh = ch
      dw = dh * ia
      dx = (cw - dw) / 2
      dy = 0
    } else {
      dw = cw
      dh = dw / ia
      dx = 0
      dy = (ch - dh) / 2
    }
    
    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, dx, dy, dw, dh)
  }

  const drawFrame = (index: number) => {
    drawFrameOnCanvas(canvasRef.current, index)
  }

  const resizeCanvas = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }
    drawFrame(frameIndexRef.current)
  }

  useLayoutEffect(() => {
    // 1. PRELOAD FRAMES (Pure JS, no React state)
    const images: HTMLImageElement[] = []
    let loaded = 0
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = FRAME_PATH(i)
      img.onload = img.onerror = () => {
        loaded++
        if (loaded === TOTAL_FRAMES) {
          imagesRef.current = images
          framesLoadedRef.current = true
          resizeCanvas()
          drawFrame(0)
          
          // Remove loader via direct DOM manipulation to avoid state updates
          const loader = document.getElementById('hero-loader')
          if (loader) {
            loader.style.opacity = '0'
            setTimeout(() => {
              if (loader) loader.style.display = 'none'
            }, 300)
          }
        }
      }
      images.push(img)
    }

    // 2. SETUP GSAP EXACTLY ONCE
    const ctx = gsap.context(() => {
      const section = sectionRef.current
      if (!section) return

      const timer = setTimeout(() => {
        resizeCanvas()
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (self) => {
              const progress = Math.max(0, Math.min(self.progress, 1))
              const frame = Math.floor(progress * (TOTAL_FRAMES - 1))
              
              if (frame !== frameIndexRef.current) {
                frameIndexRef.current = frame
                requestAnimationFrame(() => drawFrame(frame))
              }
            },
          }
        })

        panelRefs.current.forEach((el, i) => {
          if (!el) return
          const start = i * 0.2
          const end = start + 0.2
          const fadeInDuration = 0.05
          const fadeOutDuration = 0.05
          const fadeOutStart = end - fadeOutDuration

          gsap.set(el, { opacity: 0, y: 40 })

          tl.to(el, {
            opacity: 1, 
            y: 0,
            duration: fadeInDuration,
            ease: 'power3.out'
          }, start)

          if (i < PANELS.length - 1) {
            tl.to(el, {
              opacity: 0, 
              y: -30,
              duration: fadeOutDuration,
              ease: 'power2.in'
            }, fadeOutStart)
          }
        })

        const onResize = () => {
          resizeCanvas()
        }
        window.addEventListener('resize', onResize)

        return () => window.removeEventListener('resize', onResize)
      }, 100)

      return () => clearTimeout(timer)
    }, sectionRef) // Scoped context

    // 3. CLEANUP
    return () => ctx.revert()
  }, []) // EXACTLY empty dependency array, runs once only

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#050816]"
      style={{ height: '500vh' }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Fullscreen Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ objectPosition: 'center right' }}
        />

        {/* Gradient overlays to ensure text readability */}
        {/* Desktop left gradient */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none hidden md:block" 
          style={{ background: 'linear-gradient(to right, #050816 0%, rgba(5,8,22,0.8) 40%, transparent 100%)' }} 
        />
        {/* Mobile bottom-up gradient overlay */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none md:hidden" 
          style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(5,8,22,0.6) 40%, #050816 100%)' }} 
        />

        {/* Text panels container overlay */}
        <div className="absolute inset-0 z-10 w-full md:w-[42%] h-full">
          {PANELS.map((panel, i) => (
            <div
              key={panel.id}
              ref={(el) => { if (el) panelRefs.current[i] = el }}
              className="absolute inset-0 w-full flex flex-col justify-end md:justify-center px-6 pb-20 md:pb-0 md:pl-[6vw] md:pr-8"
              style={{ opacity: 0 }}
            >
              <PanelContent panel={panel} />
            </div>
          ))}
        </div>

        {/* Loading state (Now controlled via pure CSS/DOM) */}
        <div id="hero-loader" className="absolute inset-0 z-[20] flex items-center justify-center bg-[#050816]" style={{ transition: 'opacity 0.3s ease' }}>
          <div className="text-center">
            <div className="w-12 h-12 rounded-full border-2 border-[#2D7D8F] border-t-transparent animate-spin mx-auto mb-4" />
            <p style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: '14px', letterSpacing: '2px' }}>
              Loading Experience...
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

function PanelContent({ panel }: { panel: (typeof PANELS)[number] }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4 md:mb-5">
        <div style={{ width: '24px', height: '1px', background: '#2D7D8F', flexShrink: 0 }} />
        <span style={{ fontSize: '10px', letterSpacing: '3.5px', textTransform: 'uppercase', fontWeight: 600, color: '#2D7D8F', fontFamily: 'DM Sans, sans-serif' }}>
          {panel.tag}
        </span>
      </div>

      <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(32px, 8vw, 68px)', fontWeight: 500, color: 'white', lineHeight: 1.0, marginBottom: '20px' }}>
        {panel.heading.map((line, i) => (
          <span key={i} style={{ display: 'block', marginBottom: i === panel.heading.length - 1 ? 0 : '8px' }}>
            {i === panel.heading.length - 1 ? <em>{line}</em> : line}
          </span>
        ))}
      </h1>

      {'body' in panel && panel.body && (
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px', fontFamily: 'DM Sans, sans-serif', lineHeight: 1.6, marginBottom: '24px', maxWidth: '300px' }}>
          {panel.body}
        </p>
      )}

      {'cta' in panel && panel.cta && (
        <>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px', width: '100%' }}>
            <button type="button">
              Shop Now
            </button>
            <button type="button" style={{ flex: '1 1 auto', padding: '14px 28px', borderRadius: '100px', background: 'transparent', color: 'rgba(255,255,255,0.8)', fontFamily: 'DM Sans, sans-serif', fontSize: '14px', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', backdropFilter: 'blur(8px)' }}>
              See Ingredients →
            </button>
          </div>
          {'badges' in panel && panel.badges && (
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {panel.badges.map((b: string) => (
                <span key={b} style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.5px' }}>{b}</span>
              ))}
            </div>
          )}
        </>
      )}

      {'ingredients' in panel && panel.ingredients && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '300px' }}>
          {panel.ingredients.map((ing) => (
            <div key={ing.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderRadius: '12px', background: 'rgba(45,125,143,0.10)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <span style={{ color: 'white', fontSize: '13px', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}>{ing.name}</span>
              <span style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: '#2D7D8F', fontFamily: 'DM Sans, sans-serif' }}>{ing.role}</span>
            </div>
          ))}
        </div>
      )}

      {'stats' in panel && panel.stats && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {panel.stats.map((s) => (
            <div key={s.stat} style={{ display: 'flex', alignItems: 'baseline', gap: '14px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', fontWeight: 500, color: 'white', lineHeight: 1 }}>{s.stat}</span>
              <span style={{ color: 'rgba(255,255,255,0.50)', fontSize: '13px', fontFamily: 'DM Sans, sans-serif' }}>{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {'points' in panel && panel.points && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {panel.points.map((pt) => (
            <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2D7D8F', flexShrink: 0 }} />
              <span style={{ color: 'rgba(255,255,255,0.60)', fontSize: '13px', fontFamily: 'DM Sans, sans-serif' }}>{pt}</span>
            </div>
          ))}
        </div>
      )}

      {'finalCta' in panel && panel.finalCta && (
        <>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '24px' }}>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '36px', fontWeight: 700, color: 'white' }}>₹499</span>
            <span style={{ fontSize: '18px', color: 'rgba(255,255,255,0.30)', textDecoration: 'line-through', fontFamily: 'DM Sans, sans-serif' }}>₹699</span>
            <span style={{ padding: '4px 14px', borderRadius: '100px', background: '#FBE9E4', color: '#C4522A', fontSize: '11px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>28% OFF</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '300px' }}>
            <button type="button" style={{ padding: '16px', borderRadius: '100px', background: 'white', color: '#0D1B2A', fontFamily: 'DM Sans, sans-serif', fontSize: '15px', fontWeight: 500, border: 'none', cursor: 'pointer' }}>Add to Cart</button>
            <button type="button" style={{ padding: '16px', borderRadius: '100px', background: 'transparent', color: 'white', fontFamily: 'DM Sans, sans-serif', fontSize: '15px', fontWeight: 500, border: '1px solid rgba(255,255,255,0.22)', cursor: 'pointer' }}>Buy Now</button>
          </div>
        </>
      )}
    </div>
  )
}
