import { useReveal } from '../hooks/useReveal'

export default function CTA() {
  const ref = useReveal()

  return (
    <section className="py-28 bg-cream overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="relative bg-slate-blue rounded-3xl px-8 md:px-20 py-20 overflow-hidden text-center">

          {/* Background texture */}
          <span
            aria-hidden="true"
            className="absolute -bottom-8 -right-4 font-display italic font-bold text-[12rem] text-white/5 select-none leading-none pointer-events-none whitespace-nowrap"
          >
            Lumé
          </span>

          <div className="relative z-10 reveal">
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 mb-8">
              Mulai sekarang
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.1] text-white mb-6">
              Kulit yang lebih sehat
              <br />
              <em>dimulai dari satu langkah.</em>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-md mx-auto mb-12">
              Tidak perlu menunggu rutinitas yang sempurna. Mulai dengan satu produk, 
              rasakan bedanya dalam tiga minggu.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#products"
                className="text-[13px] bg-white text-slate-dark px-8 py-3.5 rounded-full hover:bg-cream transition-colors font-medium"
              >
                Lihat semua produk
              </a>
              <a
                href="#routine"
                className="text-[13px] text-white/70 border border-white/20 px-8 py-3.5 rounded-full hover:border-white/50 hover:text-white transition-colors"
              >
                Pelajari rutinitas
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
