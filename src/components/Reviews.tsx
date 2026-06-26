import { useReveal } from '../hooks/useReveal'

const reviews = [
  {
    name: 'Aisha R.',
    skin: 'Berminyak, rentan jerawat',
    text: 'Setelah 3 minggu pakai Clarity Serum, pori-pori aku kelihatan jauh lebih kecil. Pertama kalinya aku nemu serum yang ga bikin kulit makin oily.',
    product: 'Clarity Serum',
  },
  {
    name: 'Diandra P.',
    skin: 'Sensitif, mudah kemerahan',
    text: 'Calm Moisturizer literally menyelamatkan kulit aku. Teksturnya ringan, langsung meresap, dan ga ada fragrance sama sekali.',
    product: 'Calm Moisturizer',
  },
  {
    name: 'Kezia M.',
    skin: 'Normal-kering',
    text: 'Shield SPF 50 adalah sunscreen pertama yang aku pakai tiap hari tanpa skip. Ga ada whitecast, ga lengket.',
    product: 'Shield SPF 50',
  },
]

export default function Reviews() {
  const ref = useReveal()

  return (
    <section id="reviews" className="py-28 bg-ink" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="reveal">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-5">Hasil nyata</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-white">
              Kulitnya
              <br />
              <em className="text-mist">bicara sendiri.</em>
            </h2>
          </div>
          <div className="flex items-center gap-6 reveal reveal-delay-2">
            <div className="text-right">
              <p className="font-display italic text-4xl text-white">4.9</p>
              <p className="text-[11px] uppercase tracking-widest text-mist mt-1">rata-rata rating</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-right">
              <p className="font-display italic text-4xl text-white">50 rb+</p>
              <p className="text-[11px] uppercase tracking-widest text-mist mt-1">pengguna</p>
            </div>
          </div>
        </div>

        {/* Mobile: horizontal scroll. Desktop: 3-col grid */}
        <div className="flex md:grid md:grid-cols-3 gap-5 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory md:overflow-visible scrollbar-hide">
          {reviews.map(({ name, skin, text, product }, i) => (
            <div
              key={name}
              className={`border border-white/10 rounded-2xl p-8 flex flex-col gap-6 hover:border-slate-blue/40 transition-colors reveal reveal-delay-${i + 1} min-w-[80vw] md:min-w-0 snap-center flex-shrink-0 md:flex-shrink`}
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-3.5 h-3.5 text-slate-blue" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="font-display italic text-lg text-white/80 leading-relaxed flex-1">"{text}"</p>
              <div className="flex items-end justify-between pt-4 border-t border-white/10">
                <div>
                  <p className="text-sm text-white font-medium">{name}</p>
                  <p className="text-xs text-mist mt-0.5">{skin}</p>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-slate-blue bg-slate-blue/15 px-2.5 py-1 rounded-full">
                  {product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
