import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { formatRupiah } from '../components/CartDrawer'
import type { DummyOrder } from '../components/Checkout'

const STATUS_LABEL: Record<DummyOrder['status'], string> = {
  dikemas: 'Sedang dikemas',
  dikirim: 'Dalam pengiriman',
  selesai: 'Selesai',
}
const STATUS_COLOR: Record<DummyOrder['status'], string> = {
  dikemas:  'text-amber-600 bg-amber-50',
  dikirim:  'text-blue-600 bg-blue-50',
  selesai:  'text-emerald-700 bg-emerald-50',
}

function getOrders(email: string): DummyOrder[] {
  const all: DummyOrder[] = JSON.parse(localStorage.getItem('lume_orders') || '[]')
  return all.filter(o => o.email === email)
}

export default function OrderHistory() {
  const { user } = useApp()
  const [orders, setOrders] = useState<DummyOrder[]>([])

  useEffect(() => {
    if (user) setOrders(getOrders(user.email))
  }, [user])

  return (
    <section className="min-h-screen bg-[#F2F1EF] py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <a href="/" className="font-display italic text-2xl tracking-wide text-ink">Lumé</a>
          <a href="/" className="flex items-center gap-2 text-sm text-mist hover:text-ink transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Kembali ke beranda
          </a>
        </div>

        <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-3">Akun</p>
        <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] text-ink mb-10">Riwayat <em>pesanan.</em></h1>

        {!user && (
          <div className="bg-cream rounded-2xl p-12 text-center">
            <p className="text-sm text-mist mb-6">Masuk dulu untuk melihat riwayat pesananmu.</p>
            <a href="/" className="inline-block text-sm bg-ink text-cream px-6 py-3 rounded-full hover:bg-slate-dark transition-colors">
              Kembali ke beranda
            </a>
          </div>
        )}

        {user && orders.length === 0 && (
          <div className="bg-cream rounded-2xl p-12 text-center">
            <p className="font-display italic text-3xl text-ink/20 mb-4">∅</p>
            <p className="text-sm text-mist mb-6">Belum ada pesanan. Yuk mulai rutinitas pertamamu.</p>
            <a href="/#products" className="inline-block text-sm bg-ink text-cream px-6 py-3 rounded-full hover:bg-slate-dark transition-colors">
              Lihat produk
            </a>
          </div>
        )}

        {user && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map(order => (
              <a
                key={order.order_id}
                href={`/order?id=${order.order_id}`}
                className="block bg-cream rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium text-ink">{order.order_id}</p>
                    <p className="text-[11px] text-mist mt-0.5">
                      {new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <span className={`text-[11px] px-3 py-1.5 rounded-full whitespace-nowrap ${STATUS_COLOR[order.status]}`}>
                    {STATUS_LABEL[order.status]}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  {order.items.slice(0, 4).map((item, i) => (
                    <div key={i} className="w-10 h-10 rounded-lg overflow-hidden bg-[#F2F1EF] flex-shrink-0">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <p className="text-[12px] text-mist ml-1">{order.items.reduce((s, i) => s + i.qty, 0)} item</p>
                </div>

                <div className="flex justify-between items-center border-t border-ink/10 pt-4">
                  <span className="text-[12px] text-mist">Total</span>
                  <span className="font-display italic text-lg text-ink">{formatRupiah(order.gross_amount)}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
