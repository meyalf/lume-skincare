import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { formatRupiah } from './CartDrawer'

type ShippingForm = {
  name: string
  phone: string
  address: string
  city: string
  zip: string
  note: string
}

type OrderItem = { name: string; img: string; price: number; qty: number }

export type DummyOrder = {
  order_id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  zip: string
  note: string
  courier: string
  shipping_cost: number
  voucher_code: string | null
  discount: number
  subtotal: number
  gross_amount: number
  status: 'dikemas' | 'dikirim' | 'selesai'
  created_at: string
  items: OrderItem[]
}

function Field({
  label, name, type = 'text', placeholder, half, form, errors, setForm, setErrors
}: {
  label: string
  name: keyof ShippingForm
  type?: string
  placeholder?: string
  half?: boolean
  form: ShippingForm
  errors: Partial<ShippingForm>
  setForm: React.Dispatch<React.SetStateAction<ShippingForm>>
  setErrors: React.Dispatch<React.SetStateAction<Partial<ShippingForm>>>
}) {
  return (
    <div className={half ? 'flex-1' : 'w-full'}>
      <label className="text-[11px] uppercase tracking-widest text-mist mb-1.5 block">{label}</label>
      <input
        type={type}
        value={form[name]}
        onChange={(e) => {
          setForm(prev => ({ ...prev, [name]: e.target.value }))
          setErrors(prev => ({ ...prev, [name]: '' }))
        }}
        placeholder={placeholder}
        className={`w-full border rounded-2xl px-4 py-3 text-sm text-ink bg-transparent placeholder:text-mist/40 focus:outline-none transition-colors ${errors[name] ? 'border-red-300 focus:border-red-400' : 'border-ink/15 focus:border-slate-blue'}`}
      />
      {errors[name] && <p className="text-[11px] text-red-400 mt-1">{errors[name]}</p>}
    </div>
  )
}

const PROMOS: Record<string, { type: 'percent' | 'fixed'; value: number; min: number }> = {
  'LUME10':     { type: 'percent', value: 10, min: 0 },
  'WELCOME20K': { type: 'fixed',   value: 20000, min: 100000 },
}

const DUMMY_COURIERS = [
  { courier: 'jne', service: 'JNE Reguler', cost: 15000, etd: '3-5 hari' },
  { courier: 'jnt', service: 'J&T Express', cost: 13000, etd: '2-4 hari' },
  { courier: 'sicepat', service: 'SiCepat BEST', cost: 18000, etd: '1-3 hari' },
]

function saveOrder(order: DummyOrder) {
  const existing: DummyOrder[] = JSON.parse(localStorage.getItem('lume_orders') || '[]')
  existing.unshift(order)
  localStorage.setItem('lume_orders', JSON.stringify(existing))
}

export default function Checkout() {
  const { cart, cartTotal, user, clearCart } = useApp()
  const [form, setForm] = useState<ShippingForm>({
    name: user?.name || '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    note: '',
  })
  const [errors, setErrors] = useState<Partial<ShippingForm>>({})
  const [loading, setLoading] = useState(false)

  const [selectedCourier, setSelectedCourier] = useState(DUMMY_COURIERS[0])
  const [shippingChecked, setShippingChecked] = useState(false)

  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')
  const [promo, setPromo] = useState<{ code: string; discount: number } | null>(null)

  const shippingCost = shippingChecked ? selectedCourier.cost : 0
  const discount = promo?.discount ?? 0
  const grandTotal = Math.max(cartTotal + shippingCost - discount, 0)

  const checkShipping = () => {
    if (!form.city.trim()) {
      setErrors(prev => ({ ...prev, city: 'Isi kota dulu untuk cek ongkir' }))
      return
    }
    setShippingChecked(true)
  }

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase()
    const p = PROMOS[code]
    if (!p) { setPromoError('Kode promo tidak valid'); setPromo(null); return }
    if (cartTotal < p.min) { setPromoError(`Minimum belanja ${formatRupiah(p.min)}`); setPromo(null); return }
    const disc = p.type === 'percent' ? Math.round(cartTotal * p.value / 100) : p.value
    setPromo({ code, discount: disc })
    setPromoError('')
  }

  const removePromo = () => { setPromo(null); setPromoInput(''); setPromoError('') }

  const validate = () => {
    const e: Partial<ShippingForm> = {}
    if (!form.name.trim()) e.name = 'Wajib diisi'
    if (!form.phone.trim() || !/^08\d{8,11}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Format: 08xxxxxxxxxx'
    if (!form.address.trim()) e.address = 'Wajib diisi'
    if (!form.city.trim()) e.city = 'Wajib diisi'
    if (!form.zip.trim() || !/^\d{5}$/.test(form.zip)) e.zip = 'Kode pos 5 digit'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handlePayment = () => {
    if (!validate()) return
    if (!shippingChecked) { alert('Klik "Cek ongkir" dulu ya sebelum bayar.'); return }

    setLoading(true)

    setTimeout(() => {
      const orderId = `LUME-${Date.now().toString(36).toUpperCase()}`
      const order: DummyOrder = {
        order_id: orderId,
        name: form.name,
        email: user?.email || '',
        phone: form.phone,
        address: form.address,
        city: form.city,
        zip: form.zip,
        note: form.note,
        courier: selectedCourier.service,
        shipping_cost: selectedCourier.cost,
        voucher_code: promo?.code || null,
        discount: discount,
        subtotal: cartTotal,
        gross_amount: grandTotal,
        status: 'dikemas',
        created_at: new Date().toISOString(),
        items: cart.map(item => ({
          name: item.name,
          img: item.img,
          price: item.priceNum,
          qty: item.qty,
        })),
      }
      saveOrder(order)
      clearCart()
      window.location.href = `/order?id=${orderId}`
    }, 1800)
  }

  if (cart.length === 0) {
    return (
      <section id="checkout-section" className="py-28 bg-cream">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="font-display italic text-4xl text-ink/20 mb-4">∅</p>
          <p className="text-mist">Keranjangmu kosong. Tambah produk dulu ya!</p>
          <a href="#products" className="inline-block mt-6 text-sm bg-ink text-cream px-6 py-3 rounded-full hover:bg-slate-dark transition-colors">
            Lihat produk
          </a>
        </div>
      </section>
    )
  }

  return (
    <section id="checkout-section" className="py-28 bg-[#F2F1EF]">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-3">Pembayaran</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1] text-ink">
            Selesaikan <em>pesananmu.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-10">
          {/* Left col */}
          <div className="md:col-span-7 space-y-8">

            {/* User info */}
            <div className="bg-cream rounded-2xl p-6 border border-ink/8">
              <p className="text-[11px] uppercase tracking-widest text-mist mb-1">Akun</p>
              <p className="text-sm text-ink font-medium">{user?.name}</p>
              <p className="text-xs text-mist">{user?.email}</p>
            </div>

            {/* Shipping address */}
            <div className="bg-cream rounded-2xl p-8 space-y-5">
              <p className="text-[11px] uppercase tracking-widest text-slate-blue mb-2">Alamat pengiriman</p>
              <Field label="Nama lengkap" name="name" placeholder="Sesuai identitas" form={form} errors={errors} setForm={setForm} setErrors={setErrors} />
              <Field label="Nomor HP" name="phone" type="tel" placeholder="08xxxxxxxxxx" form={form} errors={errors} setForm={setForm} setErrors={setErrors} />
              <Field label="Alamat" name="address" placeholder="Jl., No., RT/RW" form={form} errors={errors} setForm={setForm} setErrors={setErrors} />
              <div className="flex gap-4">
                <Field label="Kota" name="city" placeholder="Jakarta" half form={form} errors={errors} setForm={setForm} setErrors={setErrors} />
                <Field label="Kode pos" name="zip" placeholder="12345" half form={form} errors={errors} setForm={setForm} setErrors={setErrors} />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-widest text-mist mb-1.5 block">Catatan (opsional)</label>
                <textarea
                  value={form.note}
                  onChange={(e) => setForm(prev => ({ ...prev, note: e.target.value }))}
                  placeholder="Instruksi khusus untuk kurir..."
                  rows={3}
                  className="w-full border border-ink/15 rounded-2xl px-4 py-3 text-sm text-ink bg-transparent placeholder:text-mist/40 focus:outline-none focus:border-slate-blue transition-colors resize-none"
                />
              </div>
            </div>

            {/* Shipping options */}
            <div className="bg-cream rounded-2xl p-8 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-widest text-slate-blue">Pilihan pengiriman</p>
                <button onClick={checkShipping} className="text-[12px] text-slate-blue hover:text-ink transition-colors">
                  Cek ongkir
                </button>
              </div>

              {!shippingChecked ? (
                <p className="text-[12px] text-mist/70">Isi kota lalu klik "Cek ongkir" untuk melihat pilihan kurir.</p>
              ) : (
                <div className="space-y-2">
                  {DUMMY_COURIERS.map(opt => (
                    <label
                      key={opt.service}
                      className={`flex items-center justify-between gap-4 px-4 py-3 rounded-xl border cursor-pointer transition-colors ${selectedCourier.service === opt.service ? 'border-slate-blue bg-slate-blue/5' : 'border-ink/10'}`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={selectedCourier.service === opt.service}
                          onChange={() => setSelectedCourier(opt)}
                          className="accent-slate-blue"
                        />
                        <div>
                          <p className="text-sm text-ink">{opt.service}</p>
                          <p className="text-[11px] text-mist">Estimasi {opt.etd}</p>
                        </div>
                      </div>
                      <span className="text-sm text-ink whitespace-nowrap">{formatRupiah(opt.cost)}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Promo */}
            <div className="bg-cream rounded-2xl p-8 space-y-3">
              <p className="text-[11px] uppercase tracking-widest text-slate-blue mb-2">Kode promo</p>
              {promo ? (
                <div className="flex items-center justify-between bg-slate-blue/8 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-sm text-ink font-medium">{promo.code}</p>
                    <p className="text-[11px] text-mist">Hemat {formatRupiah(promo.discount)}</p>
                  </div>
                  <button onClick={removePromo} className="text-[12px] text-mist hover:text-red-400 transition-colors">Hapus</button>
                </div>
              ) : (
                <div className="flex gap-3">
                  <input
                    value={promoInput}
                    onChange={(e) => { setPromoInput(e.target.value.toUpperCase()); setPromoError('') }}
                    onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
                    placeholder="Contoh: LUME10"
                    className="flex-1 border border-ink/15 rounded-2xl px-4 py-3 text-sm text-ink bg-transparent placeholder:text-mist/40 focus:outline-none focus:border-slate-blue transition-colors"
                  />
                  <button onClick={applyPromo} className="text-sm bg-ink text-cream px-5 rounded-2xl hover:bg-slate-dark transition-colors">
                    Pakai
                  </button>
                </div>
              )}
              {promoError && <p className="text-[11px] text-red-400">{promoError}</p>}
              <p className="text-[11px] text-mist/50">Coba: LUME10 atau WELCOME20K</p>
            </div>
          </div>

          {/* Right col — order summary */}
          <div className="md:col-span-5">
            <div className="bg-cream rounded-2xl p-8 sticky top-24">
              <p className="text-[11px] uppercase tracking-widest text-slate-blue mb-6">Ringkasan pesanan</p>

              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F2F1EF] flex-shrink-0">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-ink font-medium truncate">{item.name}</p>
                      <p className="text-[11px] text-mist">×{item.qty}</p>
                    </div>
                    <p className="text-sm text-ink flex-shrink-0">{formatRupiah(item.priceNum * item.qty)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-ink/10 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-mist">Subtotal</span>
                  <span className="text-ink">{formatRupiah(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-mist">Ongkir{shippingChecked ? ` (${selectedCourier.service})` : ''}</span>
                  <span className="text-ink">{shippingChecked ? formatRupiah(shippingCost) : 'Belum dicek'}</span>
                </div>
                {promo && (
                  <div className="flex justify-between text-sm">
                    <span className="text-mist">Voucher ({promo.code})</span>
                    <span className="text-ink">-{formatRupiah(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-medium border-t border-ink/10 pt-3">
                  <span className="text-ink">Total</span>
                  <span className="font-display italic text-xl text-ink">{formatRupiah(grandTotal)}</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full mt-6 bg-ink text-cream text-sm py-4 rounded-full hover:bg-slate-dark transition-colors font-medium disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Memproses pembayaran...
                  </>
                ) : 'Bayar sekarang'}
              </button>

              <div className="flex items-center justify-center gap-2 mt-4">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-mist/60">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="text-[10px] text-mist/60">Konfirmasi & bukti pesanan dikirim ke emailmu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
