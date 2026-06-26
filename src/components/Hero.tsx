export default function Hero() {
  return (
    <section className="relative min-h-screen bg-cream overflow-hidden">

      {/* Full bleed image - right side, mobile-safe */}
      <div className="absolute top-0 right-0 w-full md:w-[58%] h-full">
        <img
          src="model landingpage.jpg"
          alt="Lumé skincare"
          className="w-full h-full object-cover object-center"
        />
        {/* Stronger fade on mobile so text is always readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream from-30% via-cream/70 md:via-cream/30 to-transparent" />
        <div className="absolute inset-0 bg-cream/60 md:bg-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 min-h-screen flex flex-col justify-center pt-28 pb-20">
        <div className="max-w-lg">

          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-10">
            Berbasis sains — Sejak 2022
          </p>

          <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[1.05] mb-8 text-ink">
            Kulit yang
            <br />
            <em className="text-slate-blue">mengenali</em>
            <br />
            dirinya sendiri.
          </h1>

          <p className="font-sans font-light text-mist text-[15px] leading-relaxed mb-12 max-w-sm">
            Tiga produk. Satu rutinitas. Tanpa kebingungan. Lumé percaya kulit 
            yang sehat tidak butuh banyak — butuh yang tepat.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="text-[13px] bg-ink text-cream px-7 py-3.5 rounded-full hover:bg-slate-dark transition-colors"
            >
              Lihat produk
            </a>
            <a
              href="#routine"
              className="text-[13px] text-ink underline underline-offset-4 decoration-mist hover:decoration-ink transition-colors"
            >
              Cara pakainya
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 md:gap-10 mt-20 pt-10 border-t border-ink/10">
            {[['50 rb+', 'pengguna'], ['4.9', 'rata-rata rating'], ['3 langkah', 'rutinitas']].map(([val, label]) => (
              <div key={label}>
                <p className="font-display italic text-xl md:text-2xl text-ink">{val}</p>
                <p className="text-[10px] md:text-[11px] text-mist mt-1 tracking-wide uppercase">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical label */}
      <p className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] uppercase tracking-[0.3em] text-mist/40 whitespace-nowrap select-none">
        Lumé Skincare — Jakarta, Indonesia
      </p>
    </section>
  )
}
