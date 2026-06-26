import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function LoginModal() {
  const { showLogin, setShowLogin, login } = useApp()
  const [email, setEmail] = useState('')
  const [step, setStep] = useState<'email' | 'success'>('email')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Masukkan email yang valid ya.')
      return
    }
    login(trimmed)
    setStep('success')
    setTimeout(() => {
      setShowLogin(false)
      setStep('email')
      setEmail('')
      setError('')
    }, 1800)
  }

  if (!showLogin) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) { setShowLogin(false); setStep('email'); setError('') } }}
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

      <div className="relative bg-cream rounded-3xl w-full max-w-md px-10 py-12 shadow-2xl">
        <button
          onClick={() => { setShowLogin(false); setStep('email'); setError('') }}
          className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full hover:bg-ink/8 transition-colors text-mist hover:text-ink"
          aria-label="Tutup"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {step === 'email' ? (
          <>
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-6">Akun Lumé</p>
            <h2 className="font-display italic text-3xl text-ink mb-2">Selamat datang</h2>
            <p className="text-sm text-mist mb-10 leading-relaxed">
              Masukkan emailmu untuk masuk atau membuat akun baru.
            </p>
            <div className="space-y-4">
              <div>
                <label className="text-[11px] uppercase tracking-widest text-mist mb-2 block">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder="kamu@email.com"
                  className="w-full border border-ink/15 rounded-full px-5 py-3.5 text-sm text-ink bg-transparent placeholder:text-mist/50 focus:outline-none focus:border-slate-blue transition-colors"
                  autoFocus
                />
                {error && <p className="text-[12px] text-red-400 mt-2 pl-2">{error}</p>}
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-ink text-cream text-sm py-3.5 rounded-full hover:bg-slate-dark transition-colors font-medium"
              >
                Lanjutkan
              </button>
            </div>
            <p className="text-[11px] text-mist/60 text-center mt-8 leading-relaxed">
              Dengan melanjutkan, kamu menyetujui syarat & kebijakan privasi Lumé.
            </p>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-slate-blue/15 flex items-center justify-center mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-slate-blue">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="font-display italic text-2xl text-ink mb-2">Berhasil masuk!</h2>
            <p className="text-sm text-mist">Selamat datang di Lumé.</p>
          </div>
        )}
      </div>
    </div>
  )
}
