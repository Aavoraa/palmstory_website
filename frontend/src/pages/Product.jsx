import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart, Leaf, Droplet, Flame, ShieldCheck, ShoppingBag, Zap, MapPin, Clock, ZoomIn, X, Wind, Layers, Sparkles,
  ChevronLeft, ChevronRight, Check,
} from 'lucide-react'
import useMedia from '../hooks/useMedia'
import SmartImage from '../components/ui/SmartImage'
import QuantitySelector from '../components/ui/QuantitySelector'
import SectionHeading from '../components/ui/SectionHeading'
import ProductCard from '../components/ui/ProductCard'
import { Reveal } from '../components/ui/Reveal'
import { useStore } from '../context/StoreContext'
import { getProduct, getCategory, productImage, formatPrice, PRODUCTS, PACKAGING, SENSORY, getPackaging } from '../data/products'
import { CRAFT } from '../data/site'
import useDocumentTitle from '../hooks/useDocumentTitle'
import NotFound from './NotFound'
import { EASE } from '../components/ui/Reveal'

const STORAGE = {
  sweets: 'Store in a cool, dry place in an airtight container, away from direct sunlight. Best enjoyed within 15 days of opening.',
  cakes: 'Keep refrigerated after opening. Bring to room temperature for 20 minutes before serving. Best within 7 days.',
  savories: 'Store in an airtight container at room temperature, away from moisture. Best within 30 days.',
  gifting: 'Keep the box closed in a cool, dry place. Refer to the card inside for each item’s best-before date.',
}
const FEATURES = [
  [Leaf, '100% Karupatti', 'Zero white sugar'],
  [Droplet, 'Pure ghee', 'Slow clarified'],
  [Flame, 'Bronze uruli', 'Wood-fire simmer'],
  [ShieldCheck, 'Clean recipe', 'No preservatives'],
]
const SENSE_ICONS = [Wind, Layers, Sparkles]

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  useDocumentTitle(product?.name, product?.short)
  if (!product) return <NotFound />
  return <ProductView key={slug} product={product} />
}

function ProductView({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const navigate = useNavigate()
  const [variantId, setVariantId] = useState(product.variants[0].id)
  const [pack, setPack] = useState('basic')
  const [qty, setQty] = useState(1)
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [tab, setTab] = useState('description')
  const variant = product.variants.find((v) => v.id === variantId)
  const packaging = getPackaging(pack)
  const unit = variant.price + packaging.price
  const cat = getCategory(product.category)
  const saved = isWishlisted(product.slug)

  const gallery = [
    { src: productImage(product, 1), art: product.art, label: 'Hero profile', focus: product.focus },
    { src: productImage(product, 2), art: { ...product.art, tone: product.art.tone === 'ivory' ? 'beige' : 'ivory' }, label: 'Close-up' },
    { src: '/images/brand/craft-2.webp?v=20261201', art: { kind: 'pot', tone: 'beige' }, label: 'In the making' },
    { src: '/images/products/heritage-sweet-tin.webp?v=20261201', art: { kind: 'tin', tone: 'beige' }, label: 'Packaging' },
  ]
  // same category first, then the rest of the menu
  const others = PRODUCTS.filter((p) => p.slug !== product.slug)
  const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, 4)
  const sensory = SENSORY[product.category] || SENSORY.sweets

  const go = useCallback((d) => setActive((a) => (a + d + gallery.length) % gallery.length), [gallery.length])
  const closeZoom = useCallback(() => setZoom(false), [])

  // "Added ✓" feedback on the button for a moment after adding
  const [added, setAdded] = useState(false)
  const addedTimer = useRef()
  useEffect(() => () => clearTimeout(addedTimer.current), [])
  const add = (open = true) => {
    addToCart(product.slug, variantId, qty, { open, pack })
    setAdded(true)
    clearTimeout(addedTimer.current)
    addedTimer.current = setTimeout(() => setAdded(false), 1800)
  }

  // phones/tablets: a slim buy bar slides up once the main Add-to-bag row scrolls out of view
  const ctaRef = useRef(null)
  const [showBar, setShowBar] = useState(false)
  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const wide = useMedia('(min-width: 1024px)')
  const barOn = showBar && !wide
  useEffect(() => {
    document.body.classList.toggle('buybar-on', barOn)
    return () => document.body.classList.remove('buybar-on')
  }, [barOn])

  return (
    <>
      <div className="border-b border-beige bg-peach">
        <nav aria-label="Breadcrumb" className="container-site flex items-center justify-between gap-4 py-3">
          <ol className="flex min-w-0 flex-wrap items-center gap-1.5 text-[10.5px] text-cocoa-70">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li className="text-gold">/</li>
            <li>{cat.slug === 'gifting' ? <Link to="/gifting" className="hover:text-gold">{cat.name}</Link> : cat.name}</li>
            <li className="text-gold">/</li>
            <li aria-current="page" className="truncate font-semibold text-espresso">{product.name}</li>
          </ol>
          <span className="chip hidden shrink-0 bg-white text-gold ring-1 ring-gold/30 sm:inline-block">Small batch · made to order</span>
        </nav>
      </div>

      <section className="bg-peach/60">
        <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-8 py-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12 lg:py-12">
          {/* gallery */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Gallery product={product} gallery={gallery} active={active} go={go} onZoom={() => setZoom(true)} />
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {FEATURES.map(([Icon, t, d]) => (
                <li key={t} className="flex flex-col items-center gap-1 rounded-md border border-gold/25 bg-white px-2 py-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md">
                  <Icon size={16} strokeWidth={1.5} className="text-gold" />
                  <span className="text-[9.5px] font-semibold tracking-[0.1em] text-espresso uppercase">{t}</span>
                  <span className="text-[10px] text-cocoa-70">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* purchase card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.1 }} className="card h-fit p-5 sm:p-7">
            <span className="chip inline-flex items-center gap-1.5 bg-peach text-gold ring-1 ring-gold/30">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {product.kicker}
            </span>
            <h1 className="mt-4 font-serif text-[1.9rem] leading-tight font-semibold text-espresso sm:text-[2.2rem]">{product.name}</h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-cocoa-70">{product.short}</p>
            {product.contains && (
              <ul className="mt-3 grid gap-1.5 text-[13.5px] text-espresso sm:grid-cols-2">
                {product.contains.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-col-reverse items-start justify-between gap-3 rounded-md bg-peach p-4 sm:flex-row sm:gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2.5">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={unit * qty}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="font-serif text-3xl font-semibold text-espresso tabular-nums"
                      aria-live="polite"
                    >
                      {formatPrice(unit * qty)}
                    </motion.p>
                  </AnimatePresence>
                  {(qty > 1 || packaging.price > 0) && (
                    <span className="text-[11.5px] text-cocoa-70">
                      {formatPrice(variant.price)}{packaging.price > 0 && ` + ${formatPrice(packaging.price)} box`}{qty > 1 && ` × ${qty}`}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-cocoa-70">Inclusive of all taxes · fresh batch dispatched in 48h</p>
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className="flex w-full justify-between text-[10px] font-semibold tracking-[0.16em] text-espresso uppercase">
                {product.variants.length > 1 ? 'Select net quantity' : 'Format'}
              </legend>
              <div className={`mt-3 grid gap-2 ${product.variants.length > 2 ? 'grid-cols-3' : product.variants.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {product.variants.map((v) => {
                  const on = v.id === variantId
                  return (
                    <motion.button
                      key={v.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setVariantId(v.id)}
                      whileTap={{ scale: 0.97 }}
                      className={`relative overflow-hidden rounded-md border px-2.5 py-2.5 text-left transition-[border-color,box-shadow,translate] duration-300 sm:px-3 ${on ? 'border-cocoa text-ivory shadow-[0_10px_24px_-14px_rgba(93,23,19,0.8)]' : 'border-beige bg-white hover:-translate-y-0.5 hover:border-cocoa/50 hover:shadow-md'}`}
                    >
                      {on && <motion.span layoutId={`pd-variant-${product.slug}`} className="absolute inset-0 bg-cocoa" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                      <span className="relative block">
                        <span className="block font-serif text-[15px] font-semibold sm:text-base">{v.label}</span>
                        {v.note && <span className={`block text-[10.5px] leading-tight ${on ? 'text-beige' : 'text-cocoa-70'}`}>{v.note}</span>}
                        <span className={`block text-[11px] font-semibold ${on ? 'text-gold-soft' : 'text-gold'}`}>{formatPrice(v.price)}</span>
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="text-[10px] font-semibold tracking-[0.16em] text-espresso uppercase">Select presentation</legend>
              <div className="mt-3 space-y-2" role="radiogroup" aria-label="Presentation">
                {PACKAGING.map((p) => {
                  const on = pack === p.id
                  return (
                    <label key={p.id} className={`flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/40 ${on ? 'border-gold bg-peach shadow-[0_10px_24px_-16px_rgba(168,121,53,0.9)]' : 'border-beige bg-white hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-md'}`}>
                      <input type="radio" name="pack" checked={on} onChange={() => setPack(p.id)} className="sr-only" />
                      <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors ${on ? 'border-cocoa' : 'border-cocoa/40'}`}>
                        <AnimatePresence>
                          {on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 26 }} className="h-2 w-2 rounded-full bg-cocoa" />}
                        </AnimatePresence>
                      </span>
                      <span className="flex-1">
                        <span className="block text-[13px] font-semibold text-espresso">{p.name}</span>
                        <span className="block text-[11px] text-cocoa-70">{p.note}</span>
                      </span>
                      <span className="text-[10px] font-semibold tracking-[0.1em] text-gold uppercase">{p.price ? `+${formatPrice(p.price)}` : p.tag}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div ref={ctaRef} className="mt-6 flex flex-wrap items-center gap-2.5 min-[400px]:flex-nowrap">
              <QuantitySelector value={qty} onChange={setQty} />
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => add(true)}
                className={`btn h-12 min-w-0 flex-1 !px-3 max-[399px]:order-last max-[399px]:basis-full ${added ? 'bg-[#3F6B2A] text-ivory' : 'btn-primary'}`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={added ? 'added' : 'add'}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2 truncate"
                  >
                    {added ? <><Check size={15} /> Added to bag</> : <><ShoppingBag size={14} /> Add to bag — {formatPrice(unit * qty)}</>}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleWishlist(product.slug)}
                aria-pressed={saved}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-[3px] border bg-white transition-colors hover:border-cocoa max-[399px]:ml-auto ${saved ? 'border-cocoa/50 text-[#B3261E]' : 'border-beige text-cocoa'}`}
              >
                <motion.span key={saved ? 'on' : 'off'} initial={{ scale: saved ? 0.4 : 1 }} animate={{ scale: [saved ? 0.4 : 1, saved ? 1.25 : 1, 1] }} transition={{ duration: 0.4 }}>
                  <Heart size={17} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
                </motion.span>
              </motion.button>
            </div>
            <button
              onClick={() => {
                add(false)
                navigate('/checkout')
              }}
              className="btn btn-gold mt-2.5 w-full"
            >
              <Zap size={14} /> Buy now
            </button>

            <PincodeCheck />
          </motion.div>
        </div>
      </section>

      {/* sensory */}
      <section className="py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Artisanal tasting notes" title="The Sensory Experience" text="What to expect in every bite." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {sensory.map(([t, d, tags], i) => {
              const Icon = SENSE_ICONS[i]
              return (
                <Reveal key={t} delay={i * 0.1}>
                  <div className="card h-full p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-md bg-peach text-gold"><Icon size={18} strokeWidth={1.5} /></span>
                    <h3 className="mt-5 font-serif text-xl font-semibold">{t}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-cocoa-70">{d}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {tags.map((x) => <span key={x} className="rounded-[3px] bg-peach px-2.5 py-1 text-[10px] font-semibold text-cocoa">{x}</span>)}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* tabs */}
      <section className="container-site pb-20">
        <div className="card overflow-hidden">
          <div className="no-scrollbar flex overflow-x-auto border-b border-beige bg-peach/60" role="tablist">
            {[['description', 'The making'], ['ingredients', 'Ingredients'], ['storage', 'Storage & care'], ['shipping', 'Shipping']].map(([id, label]) => (
              <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`relative flex-1 shrink-0 px-5 py-4 text-[10.5px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase ${tab === id ? 'text-espresso' : 'text-cocoa-70 hover:text-espresso'}`}>
                {label}
                {tab === id && <motion.span layoutId="pd-tab" className="absolute inset-x-4 bottom-0 h-[2px] bg-gold" />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="p-6 text-[14px] leading-relaxed text-cocoa-70 sm:p-9">
              {tab === 'description' && (
                <>
                  <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-espresso"><Clock size={17} className="text-gold" /> How it’s made</h3>
                  <p className="mt-3 max-w-3xl">{product.description}</p>
                </>
              )}
              {tab === 'ingredients' && (
                <>
                  <ul className="flex flex-wrap gap-2">
                    {product.ingredients.map((i) => <li key={i} className="rounded-[3px] border border-gold/30 bg-peach px-3 py-1.5 text-xs text-espresso">{i}</li>)}
                  </ul>
                  <p className="mt-4 text-xs">Prepared in a kitchen that handles nuts, dairy, gluten and sesame.</p>
                </>
              )}
              {tab === 'storage' && <p className="max-w-3xl">{STORAGE[product.category]}</p>}
              {tab === 'shipping' && <p className="max-w-3xl">Freshly packed and dispatched within 48 hours in our keepsake packaging. Shipping charges are shown in your bag before you pay.</p>}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* craft */}
      <section className="bg-peach py-20">
        <div className="container-site">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading align="left" eyebrow="Artisanal lineage" title="How We Craft Every Batch" />
            <p className="max-w-sm text-[13px] text-cocoa-70">A slow morning ritual in our kitchen — from fresh palm sap to the final pour of ghee.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CRAFT.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <div className="card group h-full overflow-hidden">
                  <div className="relative overflow-hidden">
                    <SmartImage src={c.image} alt={c.title} art={c.art} className="aspect-[16/9]" imgClassName="transition-transform duration-[1200ms] group-hover:scale-105" />
                    <span className="chip absolute top-3 left-3 bg-espresso/85 text-ivory">{c.time}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-semibold">{c.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-cocoa-70">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* pairings */}
      <section className="container-site py-20">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading align="left" eyebrow="Curated pairings" title="Complete Your Heritage Flight" />
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => <li key={p.slug}><ProductCard product={p} compact /></li>)}
        </ul>
      </section>

      <AnimatePresence>{zoom && <Lightbox product={product} gallery={gallery} active={active} go={go} onClose={closeZoom} />}</AnimatePresence>

      {/* phones / tablets: sticky buy bar */}
      <AnimatePresence>
        {barOn && (
          <motion.div
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            exit={{ y: '110%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-x-0 bottom-0 z-[60] border-t border-gold/25 bg-[#FFFCF7]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgba(43,18,13,0.45)] backdrop-blur-md"
          >
            <div className="mx-auto flex max-w-2xl items-center gap-3">
              <SmartImage src={productImage(product)} alt="" art={product.art} position={product.focus} label={false} className="h-11 w-11 shrink-0 rounded-md" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-[15px] leading-tight font-semibold text-espresso">{product.name}</p>
                <p className="truncate text-[11px] text-cocoa-70">
                  {variant.label} · {packaging.name} · <span className="font-semibold text-cocoa">{formatPrice(unit * qty)}</span>
                </p>
              </div>
              <motion.button whileTap={{ scale: 0.95 }} onClick={() => add(true)} className="btn btn-primary h-11 shrink-0 !px-4">
                {added ? <Check size={15} /> : <ShoppingBag size={14} />} {added ? 'Added' : 'Add'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/**
 * Product gallery: swipe (or drag) between photos, arrow buttons and keyboard arrows,
 * a hover magnifier on mouse/trackpad devices, dot indicators on phones.
 */
function Gallery({ product, gallery, active, go, onZoom }) {
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const [lens, setLens] = useState(null) // cursor position in % while magnifying
  const [dir, setDir] = useState(1)
  const step = (d) => {
    setDir(d)
    go(d)
  }
  const pick = (i) => {
    setDir(i > active ? 1 : -1)
    go(i - active)
  }
  const g = gallery[active]

  return (
    <>
      <div
        className="card group relative overflow-hidden p-2 outline-none focus-visible:ring-2 focus-visible:ring-gold"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={`${product.name} photos`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded ${fine ? 'cursor-zoom-in' : ''}`}
          onMouseMove={
            fine
              ? (e) => {
                  const r = e.currentTarget.getBoundingClientRect()
                  setLens({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
                }
              : undefined
          }
          onMouseLeave={() => setLens(null)}
          onClick={fine ? onZoom : undefined}
        >
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={active}
              custom={dir}
              variants={{
                enter: (d) => ({ x: `${d * 18}%`, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d) => ({ x: `${d * -18}%`, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: EASE }}
              drag={fine ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(e, { offset, velocity }) => {
                if (offset.x < -50 || velocity.x < -400) step(1)
                else if (offset.x > 50 || velocity.x > 400) step(-1)
              }}
              className="absolute inset-0 touch-pan-y"
            >
              <SmartImage
                src={g.src}
                alt={`${product.name} — ${g.label}`}
                art={g.art}
                position={g.focus}
                className="pd-lens h-full w-full"
                imgClassName={`!transition-[opacity,transform] !duration-300 ease-out ${lens ? 'scale-[1.6]' : 'scale-100'}`}
                eager
              />
            </motion.div>
          </AnimatePresence>
          {/* the image above moves its origin with the cursor; keep the origin in sync */}
          <style>{lens ? `.pd-lens img{transform-origin:${lens.x}% ${lens.y}%}` : ''}</style>
        </div>

        {product.badge && (
          <div className="pointer-events-none absolute top-5 left-5 flex flex-col items-start gap-1">
            <span className="chip bg-espresso text-ivory">{product.badge}</span>
            <span className="chip bg-ivory/90 text-espresso">{product.kicker}</span>
          </div>
        )}

        {/* prev / next */}
        {[
          [-1, ChevronLeft, 'left-4', 'Previous photo'],
          [1, ChevronRight, 'right-4', 'Next photo'],
        ].map(([d, Icon, pos, label]) => (
          <button
            key={d}
            type="button"
            onClick={() => step(d)}
            aria-label={label}
            className={`absolute top-1/2 ${pos} grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-espresso shadow-md transition-all hover:bg-cocoa hover:text-ivory lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100`}
          >
            <Icon size={18} />
          </button>
        ))}

        {/* counter + dots + enlarge */}
        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
          <span className="rounded-full bg-espresso/70 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.12em] text-ivory backdrop-blur-sm">
            {active + 1} / {gallery.length} · {g.label}
          </span>
          <div className="flex gap-1.5 sm:hidden" aria-hidden>
            {gallery.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-5 bg-white' : 'w-1.5 bg-white/55'}`} />
            ))}
          </div>
          <button onClick={onZoom} aria-label="Enlarge image" className="grid h-9 w-9 place-items-center rounded-md bg-white/90 text-espresso shadow transition-colors hover:bg-cocoa hover:text-ivory">
            <ZoomIn size={16} />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {gallery.map((t, i) => (
          <button key={i} onClick={() => pick(i)} aria-label={`Show ${t.label}`} aria-pressed={active === i} className="group/t text-left">
            <span className={`block overflow-hidden rounded transition-all duration-300 ${active === i ? 'ring-2 ring-cocoa ring-offset-2 ring-offset-peach' : 'opacity-70 ring-1 ring-beige group-hover/t:-translate-y-0.5 group-hover/t:opacity-100 group-hover/t:shadow-md'}`}>
              <SmartImage src={t.src} alt="" art={t.art} position={t.focus} label={false} className="aspect-[4/5]" imgClassName="transition-transform duration-500 group-hover/t:scale-105" />
            </span>
            <span className={`mt-1.5 block truncate text-[10px] tracking-wide ${active === i ? 'font-semibold text-espresso' : 'text-cocoa-70'}`}>{t.label}</span>
          </button>
        ))}
      </div>
    </>
  )
}

function Lightbox({ product, gallery, active, go, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])
  const g = gallery[active]
  return (
    <motion.div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} photo viewer`}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-espresso/90 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button autoFocus aria-label="Close" onClick={onClose} className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-ivory text-espresso hover:bg-gold-soft">
        <X size={18} />
      </button>
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
            <SmartImage src={g.src} alt={`${product.name} — ${g.label}`} art={g.art} position={g.focus} className="aspect-[4/3] max-h-[78svh] w-full rounded-md" />
          </motion.div>
        </AnimatePresence>
        {[
          [-1, ChevronLeft, 'left-2 sm:-left-14', 'Previous photo'],
          [1, ChevronRight, 'right-2 sm:-right-14', 'Next photo'],
        ].map(([d, Icon, pos, label]) => (
          <button key={d} onClick={() => go(d)} aria-label={label} className={`absolute top-1/2 ${pos} grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-espresso hover:bg-gold-soft`}>
            <Icon size={20} />
          </button>
        ))}
      </div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-ivory/75 uppercase" onClick={(e) => e.stopPropagation()}>
        {active + 1} / {gallery.length} · {g.label}
      </p>
    </motion.div>
  )
}

function PincodeCheck() {
  const [pin, setPin] = useState('')
  const [result, setResult] = useState(null)
  const check = (e) => {
    e.preventDefault()
    if (!/^[1-9]\d{5}$/.test(pin)) return setResult({ ok: false, text: 'Enter a valid 6-digit PIN code.' })
    const tn = pin.startsWith('6')
    setResult({ ok: true, text: tn ? 'Delivers in 2–3 working days across Tamil Nadu.' : 'Delivers in 3–6 working days.' })
  }
  return (
    <form onSubmit={check} className="mt-6 border-t border-beige pt-5">
      <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-espresso uppercase"><MapPin size={13} className="text-gold" /> Check delivery time</p>
      <div className="mt-2.5 flex gap-2">
        <input
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
          inputMode="numeric"
          placeholder="Enter 6-digit PIN code"
          aria-label="Delivery PIN code"
          className="h-10 min-w-0 flex-1 rounded-[3px] border border-beige bg-white px-3 text-xs focus:border-gold focus:outline-none"
        />
        <button className="rounded-[3px] bg-espresso px-4 text-[10px] font-semibold tracking-[0.14em] text-ivory uppercase hover:bg-cocoa">Check</button>
      </div>
      {result && <p className={`mt-2 text-[11.5px] ${result.ok ? 'text-cocoa' : 'text-[#9b3b22]'}`}>{result.text}</p>}
    </form>
  )
}
