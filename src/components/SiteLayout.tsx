import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Facebook, Instagram, Leaf, Menu, ShoppingBag, X, Youtube } from 'lucide-react'

type Props = { cartCount: number; onCartOpen: () => void }

export function Navbar({ cartCount, onCartOpen }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const closeMenu = () => setMenuOpen(false)
  const links = [
    { to: '/academy', label: 'Academy' },
    { to: '/shop', label: 'Shop' },
    { to: '/blog', label: 'Journal' },
    { to: '/about', label: 'Our story' },
    { to: '/partners', label: 'Partners' },
  ]

  return (
    <>
      <div className="announcement">A little knowledge grows into something beautiful <span>·</span> Explore our learning library</div>
      <header className={location.pathname === '/' ? 'site-header home-header' : 'site-header'}>
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Alchemike home">
          <span className="brand-mark"><Leaf size={19} strokeWidth={1.6} /></span>
          <span className="brand-copy"><strong>Alchemike</strong><small>NATURAL COSMETICS</small></span>
        </Link>
        <button className="mobile-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="main-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenu} className={({ isActive }) => isActive || (link.to === '/academy' && location.pathname.startsWith('/courses')) ? 'active' : ''}>{link.label}</NavLink>)}
          <Link className="student-link" to="/student" onClick={closeMenu}>Student area <ArrowUpRight size={14} /></Link>
        </nav>
        <button className="cart-button" onClick={onCartOpen} aria-label={`Open shopping bag, ${cartCount} items`}><ShoppingBag size={18} /><span className="cart-label">Bag</span><span className="cart-count">{cartCount}</span></button>
      </header>
    </>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/"><span className="brand-mark"><Leaf size={19} /></span><span className="brand-copy"><strong>Alchemike</strong><small>NATURAL COSMETICS</small></span></Link>
          <p>Thoughtful education for a more informed, creative relationship with natural beauty.</p>
          <SocialLinks />
        </div>
        <div className="footer-column"><h3>Explore</h3><Link to="/academy">The academy</Link><Link to="/shop">Shop ingredients</Link><Link to="/blog">The journal</Link><Link to="/student">Student area</Link></div>
        <div className="footer-column"><h3>Get in touch</h3><Link to="/contact">Contact us</Link><a href="mailto:hello@natureacademy.example">hello@natureacademy.example</a><p>Studio location shared soon<br />By appointment only</p></div>
        <div className="footer-news"><span className="eyebrow eyebrow-light">THE BOTANICAL LETTER</span><h3>A little inspiration, naturally.</h3><p>Occasional notes from our studio, delivered with care.</p><NewsletterForm compact /></div>
      </div>
      <div className="footer-bottom"><span>© 2025 Nature Cosmetics Academy · Demonstration website</span><span>Educational content is not a substitute for safety assessment or professional advice.</span><Link to="/admin">Admin preview</Link></div>
    </footer>
  )
}

export function SocialLinks() {
  const links = [
    { href: 'https://instagram.com', label: 'Instagram', Icon: Instagram },
    { href: 'https://facebook.com', label: 'Facebook', Icon: Facebook },
    { href: 'https://youtube.com', label: 'YouTube', Icon: Youtube },
  ]
  return <div className="social-links" aria-label="Social media">
    {links.map(({ href, label, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}><Icon size={15} strokeWidth={1.7} /></a>)}
  </div>
}

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage('Please enter a valid email address.'); return }
    setMessage('Thank you — this demo form is ready to connect to an email service.')
    setEmail('')
  }
  return <form className={`newsletter-form ${compact ? 'compact' : ''}`} onSubmit={submit} noValidate>
    <label className="sr-only" htmlFor={compact ? 'footer-email' : 'newsletter-email'}>Email address</label>
    <div className="newsletter-input"><input id={compact ? 'footer-email' : 'newsletter-email'} type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} /><button type="submit" aria-label="Subscribe to newsletter"><ArrowUpRight size={18} /></button></div>
    {message && <span className="form-message" role="status">{message}</span>}
  </form>
}
