import { useApp } from '../context/AppContext'

export const formatRupiah = (num: number) =>
  'Rp ' + num.toLocaleString('id-ID').replace(/\./g, '.')

export default function CartDrawer() {
  const { showCart, setShowCart, cart, removeFromCart, updateQty, cartTotal, setShowLogin, user } = useApp()

  const handleCheckout = () => {
    if (!user) {
      setShowCart(false)
      setShowLogin(true)
      return
    }
    setShowCart(false)
    window.location.href = '#checkout'
    const el = document.getElementById('checkout-section')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${showCart ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setShowCart(false)}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md z-[90] bg-cream shadow-2xl flex flex-col transition-transform duration-400 ease-in-out ${showCart ? 'translate-x-0' : 'translate-x-full'}`}>

        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-ink/10">
          <div>
            <h2 className="font-display italic text-2xl text-ink">Keranjang</h2>
            <p className="text-[11px] text-mist mt-0.5">{cart.length === 0 ? 'Kosong' : `${cart.reduce((s,i) => s+i.qty, 0)} item`}</p>
          </div>
          <button
            onClick={() => setShowCart(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-ink/8 transition-colors text-mist hover:text-ink"
            aria-label="Tutup keranjang"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <p className="font-display italic text-4xl text-ink/10 mb-4">∅</p>
              <p className="text-sm text-mist mb-6">Keranjangmu masih kosong.</p>
              <button
                onClick={() => { setShowCart(false); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="text-[13px] bg-ink text-cream px-6 py-3 rounded-full hover:bg-slate-dark transition-colors"
              >
                Lihat produk
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((item) => (
                <div key={item.name} className="flex gap-4 items-start">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#F2F1EF]">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display italic text-base text-ink leading-tight">{item.name}</p>
                    <p className="text-[11px] text-mist mt-0.5">{item.key}</p>
                    <p className="text-sm font-medium text-ink mt-2">{formatRupiah(item.priceNum)}</p>
                    {/* Qty control */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => updateQty(item.name, item.qty - 1)}
                        className="w-7 h-7 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-colors text-sm"
                      >−</button>
                      <span className="text-sm w-4 text-center">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.name, item.qty + 1)}
                        className="w-7 h-7 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-colors text-sm"
                      >+</button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.name)}
                    className="text-mist hover:text-red-400 transition-colors mt-1 flex-shrink-0"
                    aria-label={`Hapus ${item.name}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-8 py-6 border-t border-ink/10 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-mist">Subtotal</span>
              <span className="font-display italic text-xl text-ink">{formatRupiah(cartTotal)}</span>
            </div>
            <p className="text-[11px] text-mist/60">Ongkos kirim dihitung saat checkout.</p>
            <button
              onClick={handleCheckout}
              className="w-full bg-ink text-cream text-sm py-4 rounded-full hover:bg-slate-dark transition-colors font-medium"
            >
              {user ? 'Lanjut ke pembayaran' : 'Masuk untuk checkout'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
