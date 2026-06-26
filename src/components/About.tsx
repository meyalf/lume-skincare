import { useReveal } from '../hooks/useReveal'

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="py-28 bg-cream" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <div className="grid md:grid-cols-12 gap-10 md:gap-6 items-end mb-24">
          <div className="md:col-span-6 reveal">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-8">
              Kenapa Lumé
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.1] text-ink">
              Skincare yang tidak
              <br />
              perlu penjelasan
              <br />
              <em className="text-mist">panjang.</em>
            </h2>
          </div>

          <div className="md:col-span-5 md:col-start-8 reveal reveal-delay-2">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="skincare.jpg"
                alt="Bahan skincare bersih"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-4 bg-ink rounded-2xl overflow-hidden relative min-h-[360px] reveal">
            <img
              src="simple.jpg"
              alt="Simple"
              className="w-full h-full object-cover opacity-50 absolute inset-0"
            />
            <div className="relative z-10 p-8 flex flex-col justify-end h-full min-h-[360px]">
              <p className="font-display italic text-3xl text-white mb-3">Simpel</p>
              <p className="text-sm text-white/65 leading-relaxed">
                Tiga langkah sudah cukup. Rutinitas yang konsisten mengalahkan 10-step yang setengah-setengah.
              </p>
            </div>
          </div>

         <div className="md:col-span-4 flex flex-col gap-6 reveal reveal-delay-3">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="science-backed.jpg"
                alt="Kemasan sustainable"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div>
              <p className="font-display italic text-3xl text-ink mb-3">Berbasis sains</p>
              <p className="text-sm text-mist leading-relaxed">
                Setiap formula dikembangkan berdasarkan penelitian dermatologi, bukan sekadar tren yang lewat di FYP.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-6 reveal reveal-delay-3">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="sustainable.jpg"
                alt="Kemasan sustainable"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="bg-cream border border-ink/8 rounded-2xl p-6">
              <p className="font-display italic text-2xl text-ink mb-2">Berkelanjutan</p>
              <p className="text-sm text-mist leading-relaxed">Kemasan minimal. Bahan bersih. Baik untuk kulitmu dan bumi.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
