import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, ShoppingBag, X } from 'lucide-react'
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/manrope/latin-700.css'
import './styles.css'
import { usePageMotion } from './pageMotion.js'

const products = [
  { id: 'hoodie', name: 'Washed Form Hoodie', category: 'Hoodie', color: 'Washed charcoal', price: 95, image: '/assets/hoodie.webp', description: 'A heavyweight brushed fleece hoodie with a dropped shoulder, generous hood and a softly washed finish.' },
  { id: 'bomber', name: 'District Flight Jacket', category: 'Jacket', color: 'Onyx black', price: 165, image: '/assets/bomber.webp', description: 'A sculptural nylon flight jacket with a relaxed cut, ribbed trims and a subtle technical sheen.' },
  { id: 'tee', name: 'Studio Oversized Tee', category: 'T-shirt', color: 'Bone white', price: 48, image: '/assets/tee.webp', description: 'An oversized, heavyweight cotton tee with a structured neckline and an easy, boxy silhouette.' },
]
const looks = [
  { title: 'City in motion', image: '/assets/look-plaza.webp', alt: 'Two models in oversized streetwear crossing a concrete plaza', detail: '/assets/look-stairs.webp', detailAlt: 'Model in a black flight jacket on a concrete stairway' },
  { title: 'Concrete studies', image: '/assets/look-stairs.webp', alt: 'Model in a black flight jacket on a concrete stairway', detail: '/assets/hero.webp', detailAlt: 'Detail of a washed hoodie in a concrete underpass' },
  { title: 'Shadow form', image: '/assets/hero.webp', alt: 'Model wearing a washed hoodie in an urban underpass', detail: '/assets/look-plaza.webp', detailAlt: 'Streetwear models in a concrete plaza' },
]
const links = [{ label: 'Collection', id: 'collection' }, { label: 'Lookbook', id: 'lookbook' }, { label: 'Philosophy', id: 'philosophy' }]
const sizes = ['XS', 'S', 'M', 'L', 'XL']
const money = value => '$' + value.toFixed(0)

function Wordmark({ onClick }) {
  return <a className="wordmark" onClick={onClick} href="#top" aria-label="Form District, back to top">
    <span className="brand-symbol" aria-hidden="true"><i></i><i></i><i></i></span>
    <span>FORM DISTRICT<span className="wordmark-dot">.</span></span>
  </a>
}

function Header({ count, openBag }) {
  const [indexOpen, setIndexOpen] = useState(false)
  const headerRef = useRef(null)
  const indexButton = useRef(null)
  useEffect(() => {
    if (!indexOpen) return
    const onPointer = e => { if (!headerRef.current?.contains(e.target)) setIndexOpen(false) }
    const onKey = e => {
      if (e.key === 'Escape') {
        setIndexOpen(false)
        indexButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [indexOpen])
  return <header className="district-header" ref={headerRef}>
    <Wordmark onClick={() => setIndexOpen(false)} />
    <nav className="masthead-nav" aria-label="Main navigation">
      {links.slice(0, 2).map((link, i) => <a key={link.id} href={'#' + link.id} onClick={() => setIndexOpen(false)}>
        <span className="nav-number">0{i + 1}</span>{link.label}
      </a>)}
    </nav>
    <div className="masthead-actions">
      <button className="masthead-bag" onClick={() => { setIndexOpen(false); openBag() }} aria-label={'Open bag, ' + count + (count === 1 ? ' item' : ' items')}>
        <ShoppingBag size={19} strokeWidth={1.7} /><span>{String(count).padStart(2, '0')}</span>
      </button>
      <button ref={indexButton} className="index-toggle" aria-label={indexOpen ? 'Close site index' : 'Open site index'} aria-expanded={indexOpen} aria-controls="site-index" onClick={() => setIndexOpen(!indexOpen)}>
        <span className="index-icon" aria-hidden="true">{indexOpen ? <X size={21} /> : <><i></i><i></i></>}</span>
        <span>Index</span>
      </button>
    </div>
    {indexOpen && <nav id="site-index" className="site-index" aria-label="Site index">
      <div className="index-heading">Site index <span>FD / 01</span></div>
      {[...links, { label: 'Campaign', id: 'top' }].map((link, i) => <a key={link.id} href={'#' + link.id} onClick={() => setIndexOpen(false)}>
        <span className="nav-number">0{i + 1}</span><span>{link.label}</span><ArrowUpRight size={20} />
      </a>)}
    </nav>}
  </header>
}

function Hero() {
  const reduced = useReducedMotion()
  return <section className="hero" aria-labelledby="hero-title">
    <motion.img className="hero-image" src="/assets/hero.webp" alt="Streetwear model in a washed charcoal hoodie in a concrete underpass" fetchPriority="high"
      initial={reduced ? false : { scale: 1.035 }} animate={{ scale: 1 }} transition={{ duration: 1.3, ease: [0.2, 0.65, 0.25, 1] }} />
    <div className="hero-shade" />
    <div className="hero-content">
      <motion.div className="campaign-label" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6 }}>
        <span className="red-square" /> Independent streetwear
      </motion.div>
      <h1 id="hero-title" className="hero-title">
        {['Wear Your', 'Identity'].map((line, i) => <span className="title-line" key={line}>
          <motion.span initial={reduced ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: .75, delay: .12 + i * .1, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
        </span>)}
      </h1>
      <motion.a className="primary-button" href="#collection" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4, duration: .5 }}>
        Explore collection <ArrowUpRight size={19} />
      </motion.a>
    </div>
    <div className="hero-caption"><span>Campaign 001</span><span className="caption-rule" /><span>Shadow Form</span></div>
  </section>
}

function Collection({ openProduct }) {
  const reduced = useReducedMotion()
  return <section id="collection" className="collection section-pad">
    <div className="section-heading">
      <h2>New Collection<span className="heading-dot">.</span></h2>
      <p className="section-meta"><span className="red-square" /> Volume 01</p>
    </div>
    <div className="product-grid">
      {products.map((product, index) => <article className={'product ' + (index === 1 ? 'product-offset' : '')} key={product.id}>
        <button className="product-image" onClick={() => openProduct(product)} aria-label={'View ' + product.name}>
          <img src={product.image} alt={product.name + ' in ' + product.color} loading="lazy" />
          <span className="product-open" aria-hidden="true"><ArrowUpRight size={20} /></span>
        </button>
        <div className="product-info">
          <div><p className="product-type">{product.category}</p><h3><button onClick={() => openProduct(product)}>{product.name}</button></h3><p className="product-color">{product.color}</p></div>
          <span className="price">{money(product.price)}</span>
        </div>
      </article>)}
    </div>
  </section>
}

function Lookbook() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const look = looks[index]
  const change = delta => setIndex(i => (i + delta + looks.length) % looks.length)
  return <section id="lookbook" className="lookbook section-pad">
    <div className="section-heading look-heading">
      <h2>Lookbook<span className="heading-dot">.</span></h2>
      <div className="look-controls">
        <span className="look-count" aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(looks.length).padStart(2, '0')}</span>
        <button aria-label="Previous look" onClick={() => change(-1)}><ArrowLeft size={21} /></button>
        <button aria-label="Next look" onClick={() => change(1)}><ArrowRight size={21} /></button>
      </div>
    </div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={index} className="look-spread" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduced ? {} : { opacity: 0 }} transition={{ duration: .22 }}>
        <figure className="look-main"><div className="look-image"><img src={look.image} alt={look.alt} loading="lazy" /></div><figcaption>{look.title}</figcaption></figure>
        <figure className="look-detail"><div className="look-image"><img src={look.detail} alt={look.detailAlt} loading="lazy" /></div><figcaption>Form District / Study {String(index + 1).padStart(2, '0')}</figcaption></figure>
      </motion.div>
    </AnimatePresence>
  </section>
}

function Philosophy() {
  return <section id="philosophy" className="philosophy section-pad">
    <div className="philosophy-label"><span className="red-square" /> Our philosophy</div>
    <div className="philosophy-body">
      <h2>Form follows<br /> the individual.</h2>
      <div className="philosophy-copy"><ArrowDownRight size={30} strokeWidth={1.4} /><p>FORM DISTRICT is an independent streetwear label built around shape, texture and freedom of movement. We make considered everyday pieces for people who define their own uniform.</p></div>
    </div>
  </section>
}

function Footer() {
  return <>
    <section className="closing">
      <h2>Own the form.</h2>
      <a href="#collection" className="closing-button">Shop the collection <ArrowUpRight size={20} /></a>
    </section>
    <footer className="district-footer">
      <div className="footer-imprint">
        <span className="brand-symbol" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>Independent streetwear</span>
        <span className="footer-volume">Volume 01</span>
      </div>
      <a href="#top" className="footer-signature" aria-label="Form District, back to top">FORM DISTRICT<span>.</span></a>
      <div className="footer-rule">
        <span>© {new Date().getFullYear()} Form District</span>
        <a href="#top">Back to top <ArrowUpRight size={18} /></a>
      </div>
    </footer>
  </>
}

function ShopDialog({ dialog, close, add, bag, remove }) {
  const ref = useRef(null)
  const [size, setSize] = useState('M')
  useEffect(() => { setSize('M') }, [dialog?.product?.id])
  useEffect(() => {
    const el = ref.current
    if (dialog && !el.open) el.showModal()
    if (!dialog && el.open) el.close()
    if (dialog) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [dialog])
  const product = dialog?.type === 'product' ? dialog.product : null
  return <dialog ref={ref} className="shop-dialog" data-lenis-prevent aria-labelledby="dialog-title" onClose={close} onClick={e => { if (e.target === ref.current) close() }}>
    <div className="dialog-inner">
      <button className="dialog-close" aria-label="Close dialog" onClick={close}><X size={22} /></button>
      {product ? <>
        <img className="dialog-image" src={product.image} alt={product.name} />
        <div className="dialog-content">
          <p className="product-type">{product.category}</p><h2 id="dialog-title">{product.name}</h2>
          <p>{product.color} · {money(product.price)}</p><p>{product.description}</p>
          <fieldset className="size-field"><legend>Size</legend><div>{sizes.map(s => <button key={s} className={s === size ? 'selected' : ''} aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>)}</div></fieldset>
          <button className="primary-button dialog-action" onClick={() => { add(product, size); setSize('M') }}>Add to bag <ArrowRight size={18} /></button>
        </div>
      </> : <div className="dialog-content bag-content">
        <h2 id="dialog-title">Your bag</h2>
        {bag.length === 0 ? <p>Your bag is empty. Explore the collection to find your fit.</p> : <>
          {bag.map(item => <div className="bag-item" key={item.id + item.size}>
            <img src={item.image} alt="" /><div><h3>{item.name}</h3><p>Size {item.size} · {item.quantity} × {money(item.price)}</p><button onClick={() => remove(item)}>Remove one</button></div>
          </div>)}
          <p className="bag-total">Total <strong>{money(bag.reduce((n, item) => n + item.price * item.quantity, 0))}</strong></p>
        </>}
        <button className="primary-button dialog-action" onClick={close}>Continue browsing <ArrowRight size={18} /></button>
      </div>}
    </div>
  </dialog>
}

function App() {
  const [dialog, setDialog] = useState(null)
  usePageMotion(dialog)
  const [bag, setBag] = useState(() => {
    try { const value = JSON.parse(localStorage.getItem('form-district-bag') || '[]'); return Array.isArray(value) ? value.filter(x => products.some(p => p.id === x.id) && sizes.includes(x.size) && Number.isInteger(x.quantity) && x.quantity > 0).map(x => ({ ...products.find(p => p.id === x.id), size: x.size, quantity: x.quantity })) : [] } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('form-district-bag', JSON.stringify(bag)) } catch { /* Storage may be disabled. */ } }, [bag])
  const add = (product, size) => {
    setBag(items => items.some(x => x.id === product.id && x.size === size)
      ? items.map(x => x.id === product.id && x.size === size ? { ...x, quantity: x.quantity + 1 } : x)
      : [...items, { ...product, size, quantity: 1 }])
    setDialog({ type: 'bag' })
  }
  const remove = item => setBag(items => items.flatMap(x => x.id === item.id && x.size === item.size ? (x.quantity > 1 ? [{ ...x, quantity: x.quantity - 1 }] : []) : [x]))
  return <div id="top" className="min-h-screen">
    <a className="skip-link" href="#collection">Skip to collection</a>
    <Header count={bag.reduce((n, x) => n + x.quantity, 0)} openBag={() => setDialog({ type: 'bag' })} />
    <main><Hero /><Collection openProduct={product => setDialog({ type: 'product', product })} /><Lookbook /><Philosophy /></main><Footer />
    <ShopDialog dialog={dialog} close={() => setDialog(null)} add={add} bag={bag} remove={remove} />
  </div>
}

createRoot(document.getElementById('root')).render(<App />)






