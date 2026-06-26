import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import About from './components/About'
import Products from './components/Products'
import Ingredients from './components/Ingredients'
import Routine from './components/Routine'
import BeforeAfter from './components/BeforeAfter'
import SkinQuiz from './components/SkinQuiz'
import Reviews from './components/Reviews'
import CTA from './components/CTA'
import Checkout from './components/Checkout'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import CartDrawer from './components/CartDrawer'
import WishlistDrawer from './components/WishlistDrawer'
import OrderConfirmation from './pages/OrderConfirmation'
import OrderHistory from './pages/OrderHistory'
import Analytics from './components/Analytics'

function Page() {
  const path = window.location.pathname

  if (path === '/order') return <OrderConfirmation />
  if (path === '/orders') return <OrderHistory />

  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <Products />
      <SkinQuiz />
      <Ingredients />
      <Routine />
      <BeforeAfter />
      <Reviews />
      <CTA />
      <Checkout />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Analytics />
      <div className="min-h-screen">
        <Navbar />
        <LoginModal />
        <CartDrawer />
        <WishlistDrawer />
        <Page />
      </div>
    </AppProvider>
  )
}
