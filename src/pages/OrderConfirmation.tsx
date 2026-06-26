import { useEffect, useState } from 'react'
import { formatRupiah } from '../components/CartDrawer'
import type { DummyOrder } from '../components/Checkout'

const STATUS_STEPS: { key: DummyOrder['status']; label: string; desc: string }[] = [
  {
    key: 'dikemas',
    label: 'Pesanan dikemas',
    desc: 'Produkmu sedang dipersiapkan oleh tim Lumé.',
  },
  {
    key: 'dikirim',
    label: 'Dalam pengiriman',
    desc: 'Paketmu sudah diserahkan ke kurir dan sedang melaju.',
  },
  {
    key: 'selesai',
    label: 'Pesanan tiba',
    desc: 'Paketmu sudah sampai. Selamat menikmati!',
  },
]

const STEP_ICONS = {
  dikemas: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-blue">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  dikirim: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-blue">
      <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="9" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M16 11V9a2 2 0 00-2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="12" cy="20" r="1" fill="currentColor"/>
      <circle cx="20" cy="20" r="1" fill="currentColor"/>
    </svg>
  ),
  selesai: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-blue">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
}

function getOrderIdFromUrl() {
  return new URLSearchParams(window.location.search).get('id')
}

function getOrder(id: string): DummyOrder | null {
  const all: DummyOrder[] = JSON.parse(localStorage.getItem('lume_orders') || '[]')
  return all.find(o => o.order_id === id) || null
}

export default function OrderConfirmation() {
  const [order, setOrder] = useState<DummyOrder | null>(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const id = getOrderIdFromUrl()
    if (!id) { setNotFound(true); return }
    const o = getOrder(id)
    if (o) setOrder(o)
    else setNotFound(true)
  }, [])

  const currentStepIdx = order ? STATUS_STEPS.findIndex(s => s.key === order.status) : 0

  return (
    <section className="min-h-screen bg-[#F2F1EF] py-28 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <a href="/" className="font-display italic text-2xl tracking-wide text-ink">Lumé</a>
          <a href="/" className="flex items-center gap-2 text-sm text-mist hover:text-ink transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Kembali ke beranda
          </a>
        </div>

        {notFound && (
          <div className="bg-cream rounded-2xl p-12 text-center">
            <p className="font-display italic text-3xl text-ink/20 mb-4">∅</p>
            <p className="text-sm text-mist mb-6">Pesanan tidak ditemukan.</p>
            <a href="/" className="inline-block text-sm bg-ink text-cream px-6 py-3 rounded-full hover:bg-slate-dark transition-colors">
              Kembali ke beranda
            </a>
          </div>
        )}

        {order && (
          <div className="space-y-5">
            <div className="bg-cream rounded-2xl p-10">
              <div className="w-14 h-14 rounded-full bg-slate-blue/15 flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-slate-blue">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-3">Pesanan diterima</p>
              <h1 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] text-ink mb-2">
                Terima kasih, {order.name.split(' ')[0]}.
              </h1>
              <p className="text-sm text-mist">
                Nomor pesanan <strong className="text-ink">{order.order_id}</strong> sudah kami terima.{' '}
                Bukti pembayaran & detail pesanan sudah dikirim ke <strong className="text-ink">{order.email}</strong>.
              </p>
            </div>

            <div className="bg-cream rounded-2xl p-8">
              <p className="text-[11px] uppercase tracking-widest text-slate-blue mb-6">Status pengiriman</p>
              <div className="space-y-4">
                {STATUS_STEPS.map((step, idx) => {
                  const isDone = idx <= currentStepIdx
                  const isCurrent = idx === currentStepIdx
                  return (
                    <div key={step.key} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${isDone ? 'bg-slate-blue/15' : 'bg-ink/5'}`}>
                          {STEP_ICONS[step.key]}
                        </div>
                        {idx < STATUS_STEPS.length - 1 && (
                          <div className={`w-px flex-1 mt-1 ${idx < currentStepIdx ? 'bg-slate-blue/30' : 'bg-ink/10'}`} style={{ minHeight: '20px' }} />
                        )}
                      </div>
                      <div className="pb-5">
                        <p className={`text-sm font-medium ${isCurrent ? 'text-ink' : isDone ? 'text-ink/60' : 'text-ink/30'}`}>
                          {step.label}
                          {isCurrent && <span className="ml-2 text-[10px] bg-slate-blue/10 text-slate-blue px-2 py-0.5 rounded-full">Sekarang</span>}
                        </p>
                        <p className={`text-xs mt-0.5 ${isCurrent ? 'text-mist' : 'text-mist/40'}`}>{step.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-8">
              <p className="text-[11px] uppercase tracking-widest text-slate-blue mb-6">Detail pesanan</p>
              <div className="space-y-4 mb-6">
                {order.items.map(item => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F2F1EF] flex-shrink-0">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-ink font-medium truncate">{item.name}</p>
                      <p className="text-[11px] text-mist">×{item.qty}</p>
                    </div>
                    <p className="text-sm text-ink flex-shrink-0">{formatRupiah(item.price * item.qty)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-ink/10 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-mist">Subtotal</span>
                  <span className="text-ink">{formatRupiah(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-mist">Ongkir ({order.courier})</span>
                  <span className="text-ink">{formatRupiah(order.shipping_cost)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-mist">Voucher ({order.voucher_code})</span>
                    <span className="text-ink">-{formatRupiah(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-medium border-t border-ink/10 pt-3">
                  <span className="text-ink">Total dibayar</span>
                  <span className="font-display italic text-xl text-ink">{formatRupiah(order.gross_amount)}</span>
                </div>
              </div>
            </div>

            <div className="bg-cream rounded-2xl p-8">
              <p className="text-[11px] uppercase tracking-widest text-slate-blue mb-3">Dikirim ke</p>
              <p className="text-sm text-ink font-medium">{order.name} · {order.phone}</p>
              <p className="text-sm text-mist">{order.address}, {order.city} {order.zip}</p>
              {order.note && <p className="text-xs text-mist/60 mt-1 italic">"{order.note}"</p>}
            </div>

            <div className="flex gap-3">
              <a href="/orders" className="flex-1 text-center text-sm border border-ink/15 text-ink py-3.5 rounded-full hover:bg-ink hover:text-cream transition-colors">
                Lihat riwayat pesanan
              </a>
              <a href="/" className="flex-1 text-center text-sm bg-ink text-cream py-3.5 rounded-full hover:bg-slate-dark transition-colors">
                Belanja lagi
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
