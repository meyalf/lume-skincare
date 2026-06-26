import { useReveal } from '../hooks/useReveal'

const ingredients = [
  {
    name: 'Niacinamide',
    pct: '10%',
    benefit: 'Meratakan tone kulit, mengecilkan pori, mengontrol minyak berlebih.',
    found: 'Clarity Serum',
  },
  {
    name: 'Ceramide',
    pct: 'NP + AP + EOP',
    benefit: 'Memperkuat skin barrier, mengunci kelembapan, melindungi dari iritasi.',
    found: 'Calm Moisturizer',
  },
  {
    name: 'Centella Asiatica',
    pct: '5%',
    benefit: 'Menenangkan peradangan, mempercepat regenerasi sel kulit.',
    found: 'Calm Moisturizer',
  },
  {
    name: 'Zinc PCA',
    pct: '1%',
    benefit: 'Mengontrol sebum, mengurangi kemerahan dan jerawat aktif.',
    found: 'Clarity Serum',
  },
]

export default function Ingredients() {
  const ref = useReveal()

  return (
    <section id="ingredients" className="py-28 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="grid md:grid-cols-12 items-end gap-6 mb-16">
          <div className="md:col-span-6 reveal">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-5">
              Bahan aktif
            </p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink">
              Kami tahu apa yang
              <br />
              <em>ada di dalamnya.</em>
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 reveal reveal-delay-2">
            <p className="text-sm text-mist leading-relaxed">
              Tidak ada bahan tersembunyi. Tidak ada klaim berlebihan. 
              Setiap bahan dipilih berdasarkan bukti ilmiah — bukan tren.
            </p>
          </div>
        </div>

        {/* Ingredient list — horizontal divider style */}
        <div className="border-t border-ink/10">
          {ingredients.map(({ name, pct, benefit, found }, i) => (
            <div
              key={name}
              className={`border-b border-ink/10 py-8 grid md:grid-cols-12 gap-4 md:gap-6 items-center group cursor-default reveal reveal-delay-${Math.min(i + 1, 4)}`}
            >
              {/* Name + % */}
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="font-display italic text-xl md:text-2xl text-ink group-hover:text-slate-blue transition-colors">
                  {name}
                </span>
                <span className="text-[11px] text-mist font-mono">{pct}</span>
              </div>

              {/* Benefit */}
              <p className="md:col-span-6 text-sm text-mist leading-relaxed">
                {benefit}
              </p>

              {/* Found in */}
              <div className="md:col-span-3 md:text-right">
                <span className="text-[10px] uppercase tracking-widest text-slate-blue bg-slate-blue/8 px-3 py-1.5 rounded-full">
                  {found}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-xs text-mist/60 reveal">
          * Semua bahan telah melalui uji dermatologi. Bebas paraben, pewangi sintetis, dan alkohol.
        </p>
      </div>
    </section>
  )
}
