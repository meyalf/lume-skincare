import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const ref = useReveal()

  const handleSubmit = () => {
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-ink pt-20 pb-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12 mb-16 pb-16 border-b border-white/10">
          <div className="md:col-span-5 reveal">
            <p className="font-display italic text-3xl text-white mb-4">Lumé</p>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs mb-8">
              Skincare berbasis sains untuk kulit yang butuh istirahat dari terlalu banyak produk.
            </p>
            <p className="text-[11px] uppercase tracking-widest text-white/40 mb-3">Dapatkan tips kulit sehat</p>
            {submitted ? (
              <p className="text-sm text-slate-blue font-display italic">Terima kasih! Kamu sudah terdaftar.</p>
            ) : (
              <div className="flex gap-0 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@kamu.com"
                  className="flex-1 bg-white/6 border border-white/10 text-white text-sm px-4 py-3 rounded-l-full placeholder:text-white/25 focus:outline-none focus:border-slate-blue/60 transition-colors"
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                />
                <button
                  onClick={handleSubmit}
                  className="bg-slate-blue text-white text-[12px] px-5 py-3 rounded-r-full hover:bg-slate-dark transition-colors whitespace-nowrap"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>

          <div className="md:col-span-2 md:col-start-7 reveal reveal-delay-2">
            <p className="text-[11px] uppercase tracking-widest text-white/30 mb-5">Produk</p>
            <ul className="flex flex-col gap-3">
              {['Clarity Serum', 'Calm Moisturizer', 'Shield SPF 50', 'Starter Kit'].map((p) => (
                <li key={p}>
                  <a href="#products" className="text-sm text-white/50 hover:text-white transition-colors">{p}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 reveal reveal-delay-3">
            <p className="text-[11px] uppercase tracking-widest text-white/30 mb-5">Info</p>
            <ul className="flex flex-col gap-3">
              {['Tentang kami', 'Bahan-bahan', 'Blog', 'Kontak'].map((p) => (
                <li key={p}>
                  <a href="#about" className="text-sm text-white/50 hover:text-white transition-colors">{p}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 reveal reveal-delay-4">
            <p className="text-[11px] uppercase tracking-widest text-white/30 mb-5">Ikuti kami</p>
            <ul className="flex flex-col gap-3">
              {['Instagram', 'TikTok', 'Pinterest'].map((p) => (
                <li key={p}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{p}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-3 items-center reveal">
          <p className="text-xs text-white/20">© {new Date().getFullYear()} Lumé Skincare. Hak cipta dilindungi.</p>
          <p className="text-xs text-white/15 font-display italic">Jakarta, Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
