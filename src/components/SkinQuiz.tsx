import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { useApp } from '../context/AppContext'

type Answer = { label: string; points: Record<string, number> }
type Question = { question: string; answers: Answer[] }

const QUESTIONS: Question[] = [
  {
    question: 'Gimana kondisi kulitmu menjelang siang?',
    answers: [
      { label: 'Berminyak & pori kelihatan jelas', points: { clarity: 2 } },
      { label: 'Kering atau mudah perih', points: { calm: 2 } },
      { label: 'Normal, tapi gampang merah di matahari', points: { shield: 2 } },
    ],
  },
  {
    question: 'Apa concern utama kamu sekarang?',
    answers: [
      { label: 'Pori besar & tone gak merata', points: { clarity: 2 } },
      { label: 'Kulit sensitif & mudah iritasi', points: { calm: 2 } },
      { label: 'Belum rutin pakai sunscreen', points: { shield: 2 } },
    ],
  },
  {
    question: 'Berapa lama kamu di luar ruangan tiap hari?',
    answers: [
      { label: 'Sebentar saja, di dalam ruangan terus', points: { clarity: 1, calm: 1 } },
      { label: 'Lumayan lama, sering kena AC kering', points: { calm: 2 } },
      { label: 'Sering kena matahari langsung', points: { shield: 2 } },
    ],
  },
]

const RESULTS: Record<string, { name: string; reason: string }> = {
  clarity: { name: 'Clarity Serum', reason: 'diformulasikan dengan Niacinamide + Zinc untuk pori dan tone yang lebih rata.' },
  calm: { name: 'Calm Moisturizer', reason: 'Ceramide + Centella-nya menenangkan kulit sensitif tanpa rasa lengket.' },
  shield: { name: 'Shield SPF 50', reason: 'ringan dan tanpa whitecast — gampang dijadikan kebiasaan harian.' },
}

export default function SkinQuiz() {
  const ref = useReveal()
  const { addToCart } = useApp()
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState<Record<string, number>>({})
  const [done, setDone] = useState(false)

  const answer = (points: Record<string, number>) => {
    setScores(prev => {
      const next = { ...prev }
      for (const key in points) next[key] = (next[key] || 0) + points[key]
      return next
    })
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1)
    } else {
      setDone(true)
    }
  }

  const restart = () => { setStep(0); setScores({}); setDone(false) }

  const winnerKey = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'clarity'
  const result = RESULTS[winnerKey]

  const productMap: Record<string, { name: string; key: string; desc: string; price: string; priceNum: number; tag: string; img: string }> = {
    clarity: { name: 'Clarity Serum', key: 'Niacinamide 10% + Zinc', desc: 'Pori tampak lebih kecil, tone lebih merata.', price: 'Rp 245.000', priceNum: 245000, tag: 'Terlaris', img: 'Clarity Serum.jpg' },
    calm: { name: 'Calm Moisturizer', key: 'Ceramide + Centella', desc: 'Melembapkan dan menenangkan kulit sensitif.', price: 'Rp 198.000', priceNum: 198000, tag: 'Baru', img: 'Calm Moisturizer.jpg' },
    shield: { name: 'Shield SPF 50', key: 'Sun Protection Ringan', desc: 'Seringan air, tidak ada whitecast.', price: 'Rp 175.000', priceNum: 175000, tag: 'Favorit', img: 'Shield SPF 50.jpg' },
  }

  return (
    <section id="quiz" className="py-28 bg-cream" ref={ref}>
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-3">Cari yang cocok</p>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.1] text-ink">
            Produk mana yang <em>cocok buat kamu?</em>
          </h2>
        </div>

        <div className="bg-[#F2F1EF] rounded-3xl p-8 md:p-10 reveal reveal-delay-2">
          {!done ? (
            <>
              <div className="flex items-center gap-2 mb-8">
                {QUESTIONS.map((_, i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-slate-blue' : 'bg-ink/10'}`} />
                ))}
              </div>
              <p className="text-[11px] uppercase tracking-widest text-mist mb-3">Pertanyaan {step + 1} dari {QUESTIONS.length}</p>
              <h3 className="font-display italic text-2xl text-ink mb-8">{QUESTIONS[step].question}</h3>
              <div className="space-y-3">
                {QUESTIONS[step].answers.map((a) => (
                  <button
                    key={a.label}
                    onClick={() => answer(a.points)}
                    className="w-full text-left text-sm text-ink bg-cream px-6 py-4 rounded-2xl hover:bg-ink hover:text-cream transition-colors"
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <p className="text-[11px] uppercase tracking-widest text-slate-blue mb-3">Rekomendasi buat kamu</p>
              <div className="w-24 h-24 rounded-2xl overflow-hidden mx-auto mb-5">
                <img src={productMap[winnerKey].img} alt={result.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display italic text-3xl text-ink mb-3">{result.name}</h3>
              <p className="text-sm text-mist max-w-sm mx-auto mb-8 leading-relaxed">Cocok buat kamu karena {result.reason}</p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => addToCart(productMap[winnerKey])}
                  className="text-sm bg-ink text-cream px-6 py-3 rounded-full hover:bg-slate-dark transition-colors"
                >
                  Tambah ke keranjang
                </button>
                <button onClick={restart} className="text-sm text-mist hover:text-ink transition-colors">
                  Ulangi quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
