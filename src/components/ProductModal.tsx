import { useState } from 'react'
import { useApp, type Product } from '../context/AppContext'
import { formatRupiah } from './CartDrawer'

export default function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp()
  const [qty, setQty] = useState(1)

  if (!product) return null

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

      <div className="relative bg-cream rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-cream/90 hover:bg-ink/8 transition-colors text-mist hover:text-ink"
          aria-label="Tutup"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="aspect-square md:aspect-auto">
          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="p-8 md:p-10 flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-slate-blue">{product.tag}</span>
          <h2 className="font-display italic text-3xl text-ink mt-1 mb-1">{product.name}</h2>
          <p className="text-xs text-mist mb-4">{product.key}</p>
          <p className="text-sm text-mist leading-relaxed mb-6">{product.desc}</p>

          <p className="font-display text-2xl text-ink mb-6">{product.price}</p>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-[11px] uppercase tracking-widest text-mist">Jumlah</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-colors"
              >−</button>
              <span className="text-sm w-5 text-center">{qty}</span>
              <button
                onClick={() => setQty(q => q + 1)}
                className="w-8 h-8 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-colors"
              >+</button>
            </div>
          </div>

          <div className="mt-auto flex items-center gap-3">
            <button
              onClick={handleAdd}
              className="flex-1 bg-ink text-cream text-sm py-3.5 rounded-full hover:bg-slate-dark transition-colors font-medium"
            >
              Tambah ke keranjang — {formatRupiah(product.priceNum * qty)}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`w-12 h-12 flex-shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                isWishlisted(product.name) ? 'border-red-300 text-red-400 bg-red-50' : 'border-ink/15 text-mist hover:text-ink'
              }`}
              aria-label="Simpan ke wishlist"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted(product.name) ? 'currentColor' : 'none'}>
                <path d="M12 21s-7.5-4.6-10-9.2C0.3 8.2 1.8 4.8 5 3.8c2.2-.7 4.3.2 5.5 2 .5.7 1 .7 1.5 0 1.2-1.8 3.3-2.7 5.5-2 3.2 1 4.7 4.4 3 8C19.5 16.4 12 21 12 21z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
