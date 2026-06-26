import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { useApp, type Product } from '../context/AppContext'
import ProductModal from './ProductModal'

const products: Product[] = [
  {
    name: 'Clarity Serum',
    key: 'Niacinamide 10% + Zinc',
    desc: 'Pori tampak lebih kecil, tone lebih merata, dan glow tanpa terasa berat.',
    price: 'Rp 245.000',
    priceNum: 245000,
    tag: 'Terlaris',
    img: 'Clarity Serum.jpg',
  },
  {
    name: 'Calm Moisturizer',
    key: 'Ceramide + Centella',
    desc: 'Melembapkan dan menenangkan kulit sensitif, tanpa rasa lengket.',
    price: 'Rp 198.000',
    priceNum: 198000,
    tag: 'Baru',
    img: 'Calm Moisturizer.jpg',
  },
  {
    name: 'Shield SPF 50',
    key: 'Sun Protection Ringan',
    desc: 'Seringan air, tidak ada whitecast. Sunscreen pertama yang ga mau skip.',
    price: 'Rp 175.000',
    priceNum: 175000,
    tag: 'Favorit',
    img: 'Shield SPF 50.jpg',
  },
  {
    name: 'Starter Kit Lengkap',
    key: 'Clarity + Calm + Shield',
    desc: 'Rutinitas lengkap dalam satu bundle — hemat dibanding beli satuan.',
    price: 'Rp 549.000',
    priceNum: 549000,
    tag: 'Bundle · Hemat 11%',
    img: 'simple.jpg',
  },
]

function HeartButton({ product }: { product: Product }) {
  const { toggleWishlist, isWishlisted } = useApp()
  const saved = isWishlisted(product.name)
  return (
    <button
      onClick={(e) => { e.stopPropagation(); toggleWishlist(product) }}
      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm ${
        saved ? 'bg-red-50 text-red-400' : 'bg-cream/80 text-mist hover:text-ink'
      }`}
      aria-label="Simpan ke wishlist"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'}>
        <path d="M12 21s-7.5-4.6-10-9.2C0.3 8.2 1.8 4.8 5 3.8c2.2-.7 4.3.2 5.5 2 .5.7 1 .7 1.5 0 1.2-1.8 3.3-2.7 5.5-2 3.2 1 4.7 4.4 3 8C19.5 16.4 12 21 12 21z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    </button>
  )
}

export default function Products() {
  const ref = useReveal()
  const { addToCart } = useApp()
  const [selected, setSelected] = useState<Product | null>(null)

  return (
    <section id="products" className="py-28 bg-[#F2F1EF]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <div className="mb-10">
          <div className="reveal">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-blue mb-5">Produk kami</p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] text-ink">
              Tiga produk.
              <br />
              <em>Satu rutinitas.</em>
            </h2>
          </div>
        </div>
        <p className="text-sm text-mist max-w-xs leading-relaxed reveal reveal-delay-2 mb-10 md:hidden">
          Dirancang untuk bekerja bersama — atau masing-masing sudah cukup sendiri.
        </p>

            <div className="grid md:grid-cols-12 gap-5">
              {/* Large card */}
              <div className="md:col-span-7 bg-cream rounded-2xl overflow-hidden hover-lift group reveal">
                <div className="aspect-[16/10] overflow-hidden relative cursor-pointer" onClick={() => setSelected(products[0])}>
                  <img src={products[0].img} alt={products[0].name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4"><HeartButton product={products[0]} /></div>
                </div>
                <div className="p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="cursor-pointer" onClick={() => setSelected(products[0])}>
                    <span className="text-[10px] uppercase tracking-widest text-slate-blue">{products[0].tag}</span>
                    <h3 className="font-display italic text-2xl text-ink mt-1 mb-1">{products[0].name}</h3>
                    <p className="text-xs text-mist mb-3">{products[0].key}</p>
                    <p className="text-sm text-mist max-w-xs leading-relaxed">{products[0].desc}</p>
                  </div>
                  <div className="flex-shrink-0 sm:text-right">
                    <p className="font-display text-xl text-ink mb-3">{products[0].price}</p>
                    <button
                      onClick={() => addToCart(products[0])}
                      className="text-[12px] bg-ink text-cream px-5 py-2.5 rounded-full hover:bg-slate-dark transition-colors whitespace-nowrap"
                    >
                      Tambah ke keranjang
                    </button>
                  </div>
                </div>
              </div>

              {/* Two small cards */}
              <div className="md:col-span-5 flex flex-col gap-5">
                {products.slice(1, 3).map((p, i) => (
                  <div key={p.name} className={`bg-cream rounded-2xl overflow-hidden hover-lift group flex-1 reveal reveal-delay-${i + 2}`}>
                    <div className="aspect-[16/9] overflow-hidden relative cursor-pointer" onClick={() => setSelected(p)}>
                      <img src={p.img} alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-3 right-3"><HeartButton product={p} /></div>
                    </div>
                    <div className="p-6 flex items-end justify-between gap-4">
                      <div className="cursor-pointer" onClick={() => setSelected(p)}>
                        <span className="text-[10px] uppercase tracking-widest text-slate-blue">{p.tag}</span>
                        <h3 className="font-display italic text-xl text-ink mt-1 mb-0.5">{p.name}</h3>
                        <p className="text-xs text-mist mb-1">{p.key}</p>
                        <p className="text-xs text-mist/80 leading-relaxed max-w-[180px] md:hidden lg:block">{p.desc}</p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <p className="font-sans text-sm font-medium text-ink mb-2">{p.price}</p>
                        <button
                          onClick={() => addToCart(p)}
                          className="text-[11px] border border-ink/20 text-ink px-4 py-2 rounded-full hover:bg-ink hover:text-cream transition-colors whitespace-nowrap"
                        >
                          Tambah
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Starter kit bundle banner */}
            <div className="mt-5 bg-ink rounded-2xl overflow-hidden reveal reveal-delay-3 flex flex-col sm:flex-row items-center gap-6 p-8">
              <div className="flex-1">
                <span className="text-[10px] uppercase tracking-widest text-slate-blue">{products[3].tag}</span>
                <h3 className="font-display italic text-2xl text-cream mt-1 mb-1">{products[3].name}</h3>
                <p className="text-sm text-cream/60 max-w-md leading-relaxed">{products[3].desc}</p>
              </div>
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="text-right">
                  <p className="text-[11px] text-cream/40 line-through">Rp 618.000</p>
                  <p className="font-display text-xl text-cream">{products[3].price}</p>
                </div>
                <button
                  onClick={() => addToCart(products[3])}
                  className="text-[12px] bg-cream text-ink px-5 py-2.5 rounded-full hover:bg-slate-blue hover:text-cream transition-colors whitespace-nowrap"
                >
                  Ambil bundle
                </button>
              </div>
            </div>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
