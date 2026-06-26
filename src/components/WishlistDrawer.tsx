import { useApp } from '../context/AppContext'
import { formatRupiah } from './CartDrawer'

export default function WishlistDrawer() {
  const { showWishlist, setShowWishlist, wishlist, toggleWishlist, addToCart } = useApp()

  return (
    <>
      <div
        className={`fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${showWishlist ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setShowWishlist(false)}
      />

      <div className={`fixed top-0 right-0 h-full w-full max-w-md z-[90] bg-cream shadow-2xl flex flex-col transition-transform duration-400 ease-in-out ${showWishlist ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-8 py-6 border-b border-ink/10">
          <div>
            <h2 className="font-display italic text-2xl text-ink">Wishlist</h2>
            <p className="text-[11px] text-mist mt-0.5">{wishlist.length === 0 ? 'Kosong' : `${wishlist.length} produk disimpan`}</p>
          </div>
          <button
            onClick={() => setShowWishlist(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-ink/8 transition-colors text-mist hover:text-ink"
            aria-label="Tutup wishlist"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-ink/10 mb-4">
                <path d="M12 21s-7.5-4.6-10-9.2C0.3 8.2 1.8 4.8 5 3.8c2.2-.7 4.3.2 5.5 2 .5.7 1 .7 1.5 0 1.2-1.8 3.3-2.7 5.5-2 3.2 1 4.7 4.4 3 8C19.5 16.4 12 21 12 21z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              <p className="text-sm text-mist mb-6">Belum ada produk yang disimpan.</p>
              <button
                onClick={() => { setShowWishlist(false); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="text-[13px] bg-ink text-cream px-6 py-3 rounded-full hover:bg-slate-dark transition-colors"
              >
                Lihat produk
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {wishlist.map((item) => (
                <div key={item.name} className="flex gap-4 items-start">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#F2F1EF]">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display italic text-base text-ink leading-tight">{item.name}</p>
                    <p className="text-[11px] text-mist mt-0.5">{item.key}</p>
                    <p className="text-sm font-medium text-ink mt-2">{formatRupiah(item.priceNum)}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => addToCart(item)}
                        className="text-[11px] bg-ink text-cream px-4 py-2 rounded-full hover:bg-slate-dark transition-colors"
                      >
                        Tambah ke keranjang
                      </button>
                      <button
                        onClick={() => toggleWishlist(item)}
                        className="text-mist hover:text-red-400 transition-colors"
                        aria-label={`Hapus ${item.name} dari wishlist`}
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
