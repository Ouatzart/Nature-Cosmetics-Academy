import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Navbar } from './components/SiteLayout'
import { articles, courses, products } from './data/catalog'
import type { CartItem, Product } from './types'
import {
  AboutPage, AcademyPage, AdminPage, ArticlePage, BlogPage, ContactPage, CoursePage,
  HomePage, NotFoundPage, PartnersPage, ProductPage, ShopPage, StudentPage,
} from './pages/Pages'
import './styles.css'

function CartDrawer({ items, onClose, onQuantity, onRemove }: {
  items: CartItem[]
  onClose: () => void
  onQuantity: (id: string, amount: number) => void
  onRemove: (id: string) => void
}) {
  const [notice, setNotice] = useState('')
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0)
  return <div className="cart-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-heading">
      <header><div><span className="eyebrow">YOUR MAKING TABLE</span><h2 id="cart-heading">Shopping bag <span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h2></div><button className="icon-button" onClick={onClose} aria-label="Close shopping bag"><X /></button></header>
      {items.length ? <>
        <div className="cart-items">{items.map(({ product, quantity }) => <article className="cart-item" key={product.id}><img src={product.image} alt="" /><div className="cart-item-info"><span className="eyebrow">{product.category}</span><strong>{product.name}</strong><b>${(product.price * quantity).toFixed(2)}</b><div className="quantity-control"><button aria-label={`Decrease ${product.name} quantity`} onClick={() => onQuantity(product.id, -1)}><Minus size={13} /></button><span>{quantity}</span><button aria-label={`Increase ${product.name} quantity`} onClick={() => onQuantity(product.id, 1)}><Plus size={13} /></button><button className="remove-item" aria-label={`Remove ${product.name}`} onClick={() => onRemove(product.id)}><Trash2 size={14} /></button></div></div></article>)}</div>
        <div className="cart-summary"><div><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="button button-dark button-full" onClick={() => setNotice('Checkout is a demonstration only. No order has been placed and no payment has been taken.')}>Continue to checkout <ArrowRight size={16} /></button>{notice && <span className="form-message" role="status">{notice}</span>}<small>Payments, shipping and order confirmation are not connected.</small></div>
      </> : <div className="cart-empty"><ShoppingBag size={30} /><h3>Your bag is taking a breather.</h3><p>Find something lovely for your next making session.</p><Link className="button button-dark" to="/shop" onClick={onClose}>Explore the shop <ArrowRight size={16} /></Link></div>}
    </aside>
  </div>
}

function PageMetadata() {
  const location = useLocation()
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Nature Cosmetics Academy — Learn the Art of Natural Beauty',
      '/academy': 'Online Academy | Nature Cosmetics Academy',
      '/shop': 'Shop | Nature Cosmetics Academy',
      '/blog': 'The Botanical Journal | Nature Cosmetics Academy',
      '/about': 'Our Story | Nature Cosmetics Academy',
      '/partners': 'Partners | Nature Cosmetics Academy',
      '/contact': 'Contact | Nature Cosmetics Academy',
      '/student': 'Student Area | Nature Cosmetics Academy',
      '/admin': 'Owner Preview | Nature Cosmetics Academy',
    }
    const course = location.pathname.match(/^\/courses\/([^/]+)$/)
      ? courses.find((item) => item.id === location.pathname.split('/')[2])
      : undefined
    const product = location.pathname.match(/^\/products\/([^/]+)$/)
      ? products.find((item) => item.id === location.pathname.split('/')[2])
      : undefined
    const article = location.pathname.match(/^\/journal\/([^/]+)$/)
      ? articles.find((item) => item.id === location.pathname.split('/')[2])
      : undefined
    const baseTitle = course ? `${course.title} | Nature Cosmetics Academy`
      : product ? `${product.name} | Nature Cosmetics Academy`
        : article ? `${article.title} | The Botanical Journal`
          : titles[location.pathname] || 'Learn, create and master natural beauty formulations'
    const pageDescription = course?.description || product?.description || article?.excerpt
      || (location.pathname === '/shop' ? 'Shop ingredients, tools and lesson-ready kits for natural cosmetics making.' : 'Learn, create and master natural beauty formulations through professional lessons and practical knowledge.')
    document.title = baseTitle
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = pageDescription
    const socialTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (socialTitle) socialTitle.content = baseTitle
    const socialDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (socialDescription) socialDescription.content = pageDescription
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')
    if (twitterTitle) twitterTitle.content = baseTitle
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')
    if (twitterDescription) twitterDescription.content = pageDescription
  }, [location.pathname])
  return null
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])
  function addProduct(product: Product) {
    if (!product.available) return
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id)
      return existing
        ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1 }]
    })
    setCartOpen(true)
  }
  function changeQuantity(id: string, amount: number) {
    setCart((current) => current.flatMap((item) => item.product.id === id
      ? (item.quantity + amount <= 0 ? [] : [{ ...item, quantity: item.quantity + amount }])
      : [item]))
  }
  function removeProduct(id: string) {
    setCart((current) => current.filter((item) => item.product.id !== id))
  }
  return <>
    <PageMetadata />
    <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
    <Routes>
      <Route path="/" element={<HomePage onAdd={addProduct} />} />
      <Route path="/academy" element={<AcademyPage />} />
      <Route path="/courses/:id" element={<CoursePage />} />
      <Route path="/shop" element={<ShopPage onAdd={addProduct} />} />
      <Route path="/products/:id" element={<ProductPage onAdd={addProduct} />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/journal/:id" element={<ArticlePage />} />
      <Route path="/student" element={<StudentPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/partners" element={<PartnersPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <Footer />
    {cartOpen && <CartDrawer items={cart} onClose={() => setCartOpen(false)} onQuantity={changeQuantity} onRemove={removeProduct} />}
  </>
}
