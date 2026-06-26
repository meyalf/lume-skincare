import { useReveal } from '../hooks/useReveal'

const steps = [
  {
    no: '01',
    name: 'Clarity Serum',
    when: 'Pagi & Malam',
    how: '2–3 tetes ke wajah bersih. Tepuk-tepuk pelan hingga meresap sempurna.',
    img: 'Clarity Serum.jpg',
  },
  {
    no: '02',
    name: 'Calm Moisturizer',
    when: 'Pagi & Malam',
    how: 'Ambil sebesar kacang polong. Ratakan ke seluruh wajah dan leher.',
    img: 'Calm Moisturizer.jpg',
  },
  {
    no: '03',
    name: 'Shield SPF 50',
    when: 'Pagi saja',
    how: 'Oleskan merata sebagai langkah terakhir. Tunggu 1 menit sebelum makeup.',
    img: 'Shield SPF 50.jpg',
  },
]

export default function Routine() {
  const ref = useReveal()

  return (
    <section id="routine" className="py-28 bg-[#F2F1EF]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <div className="grid md:grid-cols-12 items-start gap-10 mb-20">
          <div className="md:col-span-5 reveal">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-5">Cara pakainya</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink">
              Selesai dalam
              <br />
              <em>dua menit.</em>
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 flex items-end h-full reveal reveal-delay-2">
            <p className="text-sm text-mist leading-relaxed">
              Setiap produk efektif dipakai sendiri — tapi bekerja paling baik sebagai rutinitas lengkap.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-ink/8 rounded-2xl overflow-hidden">
          {steps.map(({ no, name, when, how, img }, i) => (
            <div key={no} className={`bg-cream p-8 group reveal reveal-delay-${i + 1}`}>
              <div className="aspect-square rounded-xl overflow-hidden mb-7">
                <img src={img} alt={name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex items-start justify-between mb-4">
                <span className="font-display italic text-5xl text-ink/10 leading-none">{no}</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-blue bg-slate-blue/10 px-2.5 py-1 rounded-full mt-1">
                  {when}
                </span>
              </div>
              <h3 className="font-display italic text-xl text-ink mb-2">{name}</h3>
              <p className="text-sm text-mist leading-relaxed">{how}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
