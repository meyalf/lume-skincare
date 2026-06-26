import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { user, logout, setShowLogin, setShowCart, cartCount, setShowWishlist, wishlist } = useApp()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-cream/95 backdrop-blur-md border-b border-ink/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="font-display italic text-2xl tracking-wide text-ink">
          Lumé
        </a>

        {/* Center nav */}
        <div className="hidden md:flex items-center gap-10">
          {[['Produk', '#products'], ['Tentang', '#about'], ['Rutinitas', '#routine'], ['Ulasan', '#reviews']].map(([label, href]) => (
            <a key={label} href={href} className="text-[13px] text-mist hover:text-ink transition-colors tracking-wide">
              {label}
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-5">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-[13px] text-mist">Hai, {user.name.split(' ')[0]}</span>
              <a href="/orders" className="text-[13px] text-mist hover:text-ink transition-colors">Pesanan saya</a>
              <button onClick={logout} className="text-[13px] text-mist hover:text-ink transition-colors">Keluar</button>
            </div>
          ) : (
            <button onClick={() => setShowLogin(true)} className="text-[13px] text-mist hover:text-ink transition-colors">
              Masuk
            </button>
          )}

          {/* Wishlist button */}
          <button
            onClick={() => setShowWishlist(true)}
            className="relative text-mist hover:text-ink transition-colors"
            aria-label="Buka wishlist"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 21s-7.5-4.6-10-9.2C0.3 8.2 1.8 4.8 5 3.8c2.2-.7 4.3.2 5.5 2 .5.7 1 .7 1.5 0 1.2-1.8 3.3-2.7 5.5-2 3.2 1 4.7 4.4 3 8C19.5 16.4 12 21 12 21z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-slate-blue text-white text-[9px] rounded-full flex items-center justify-center font-medium">
                {wishlist.length > 9 ? '9+' : wishlist.length}
              </span>
            )}
          </button>

          {/* Cart button */}
          <button
            onClick={() => setShowCart(true)}
            className="relative text-[13px] bg-ink text-cream px-5 py-2 rounded-full hover:bg-slate-dark transition-colors flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Keranjang
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-slate-blue text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile: cart icon + hamburger */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setShowWishlist(true)}
            className="relative"
            aria-label="Buka wishlist"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" className="text-ink">
              <path d="M12 21s-7.5-4.6-10-9.2C0.3 8.2 1.8 4.8 5 3.8c2.2-.7 4.3.2 5.5 2 .5.7 1 .7 1.5 0 1.2-1.8 3.3-2.7 5.5-2 3.2 1 4.7 4.4 3 8C19.5 16.4 12 21 12 21z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-slate-blue text-white text-[9px] rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setShowCart(true)}
            className="relative"
            aria-label="Buka keranjang"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-ink">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-slate-blue text-white text-[9px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            <div className="flex flex-col gap-1.5 w-5">
              <span className={`block h-px bg-ink transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-px bg-ink transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-px bg-ink transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden bg-cream border-t border-ink/10 overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 py-8 flex flex-col gap-6">
          {[['Produk', '#products'], ['Tentang', '#about'], ['Rutinitas', '#routine'], ['Ulasan', '#reviews']].map(([label, href]) => (
            <a key={label} href={href} className="text-base text-ink hover:text-slate-blue transition-colors" onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          {user ? (
            <>
              <a href="/orders" className="text-left text-base text-mist hover:text-ink transition-colors" onClick={() => setOpen(false)}>
                Pesanan saya
              </a>
              <button onClick={() => { logout(); setOpen(false) }} className="text-left text-sm text-mist">
                Keluar ({user.name})
              </button>
            </>
          ) : (
            <button onClick={() => { setShowLogin(true); setOpen(false) }} className="text-left text-base text-mist hover:text-ink transition-colors">
              Masuk
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
