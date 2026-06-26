import { useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

export default function BeforeAfter() {
  const ref = useReveal()
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const dragging = useRef(false)

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }

  return (
    <section className="py-28 bg-[#F2F1EF]" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-3">Hasil nyata</p>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.1] text-ink">
            Lihat <em>perubahannya.</em>
          </h2>
          <p className="text-sm text-mist mt-4 max-w-md mx-auto leading-relaxed">
            Geser untuk membandingkan — 6 minggu pakai rutinitas Lumé secara konsisten.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative aspect-[4/3] md:aspect-[16/9] rounded-3xl overflow-hidden cursor-ew-resize select-none reveal reveal-delay-2"
          onMouseDown={(e) => { dragging.current = true; updateFromClientX(e.clientX) }}
          onMouseMove={(e) => { if (dragging.current) updateFromClientX(e.clientX) }}
          onMouseUp={() => { dragging.current = false }}
          onMouseLeave={() => { dragging.current = false }}
          onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
          onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
        >
          <div className="absolute inset-0">
            <img src="/after.jpg" alt="Sesudah" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
            <img src="/before.jpg" alt="Sebelum" className="w-full h-full object-cover object-left" />
          </div>

          <span className="absolute top-5 left-5 text-[11px] uppercase tracking-widest text-ink/70 bg-cream/80 px-3 py-1.5 rounded-full">Sebelum</span>
          <span className="absolute top-5 right-5 text-[11px] uppercase tracking-widest text-ink/70 bg-cream/80 px-3 py-1.5 rounded-full">Sesudah</span>

          <div className="absolute top-0 bottom-0 w-0.5 bg-cream" style={{ left: `${position}%` }}>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-cream shadow-lg flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-ink">
                <path d="M8 5l-6 7 6 7M16 5l6 7-6 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
