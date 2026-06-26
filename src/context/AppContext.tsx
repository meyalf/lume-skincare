import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type Product = {
  name: string
  key: string
  desc: string
  price: string
  priceNum: number
  tag: string
  img: string
}

export type CartItem = Product & { qty: number }

type User = { email: string; name: string }

type AppContextType = {
  user: User | null
  login: (email: string) => void
  logout: () => void
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (name: string) => void
  updateQty: (name: string, qty: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
  showLogin: boolean
  setShowLogin: (v: boolean) => void
  showCart: boolean
  setShowCart: (v: boolean) => void
  wishlist: Product[]
  toggleWishlist: (product: Product) => void
  isWishlisted: (name: string) => boolean
  showWishlist: boolean
  setShowWishlist: (v: boolean) => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('lume_user')
    return saved ? JSON.parse(saved) : null
  })
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('lume_cart')
    return saved ? JSON.parse(saved) : []
  })
  const [showLogin, setShowLogin] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showWishlist, setShowWishlist] = useState(false)
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('lume_wishlist')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('lume_cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('lume_wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const login = (email: string) => {
    const name = email.split('@')[0].replace(/[._]/g, ' ')
    const u = { email, name: name.charAt(0).toUpperCase() + name.slice(1) }
    setUser(u)
    localStorage.setItem('lume_user', JSON.stringify(u))
    setShowLogin(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('lume_user')
  }

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === product.name)
      if (existing) return prev.map(i => i.name === product.name ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    setShowCart(true)
  }

  const removeFromCart = (name: string) => {
    setCart(prev => prev.filter(i => i.name !== name))
  }

  const updateQty = (name: string, qty: number) => {
    if (qty < 1) { removeFromCart(name); return }
    setCart(prev => prev.map(i => i.name === name ? { ...i, qty } : i))
  }

  const clearCart = () => setCart([])

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.name === product.name)
      if (exists) return prev.filter(p => p.name !== product.name)
      return [...prev, product]
    })
  }

  const isWishlisted = (name: string) => wishlist.some(p => p.name === name)

  const cartTotal = cart.reduce((sum, i) => sum + i.priceNum * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <AppContext.Provider value={{
      user, login, logout,
      cart, addToCart, removeFromCart, updateQty, clearCart,
      cartTotal, cartCount,
      showLogin, setShowLogin,
      showCart, setShowCart,
      wishlist, toggleWishlist, isWishlisted,
      showWishlist, setShowWishlist,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
