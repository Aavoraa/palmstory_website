import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Copy, Check, Truck, Gift, Briefcase, ShoppingBag, Sparkles, ArrowRight, Tag } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import SectionHeading from '../components/ui/SectionHeading'
import MagneticButton from '../components/ui/MagneticButton'
import { Reveal, EASE } from '../components/ui/Reveal'
import { WhatsApp } from '../components/ui/Icons'
import { useStore } from '../context/StoreContext'
import { PRODUCTS, formatPrice } from '../data/products'
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES, WELCOME_CODE } from '../data/site'
import { whatsappOrderLink } from '../lib/orderLinks'
import useDocumentTitle from '../hooks/useDocumentTitle'

const PCT = Math.round((PROMO_CODES[WELCOME_CODE] || 0) * 100)

/**
 * Special Offers — only the offers that really work at checkout today:
 * the welcome code, free shipping + heritage packaging over the threshold, and bulk pricing.
 */
export default function Offers() {
  useDocumentTitle('Special Offers', `${PCT}% off with ${WELCOME_CODE}, free shipping over ${formatPrice(FREE_SHIPPING_THRESHOLD)} and more.`)
  const picks = PRODUCTS.filter((p) => p.badge).slice(0, 8)

  return (
    <>
      <Hero />
      <Perks />
      <ShippingMeter />

      <section className="container-site py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading align="left" eyebrow="Use your code on these" title="Offer favourites" />
          <Link to="/shop" className="link-lux shrink-0 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">Shop all →</Link>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {picks.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} compact />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cocoa py-16 text-center text-ivory sm:py-20">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow !text-gold-soft">Festive & seasonal deals</p>
            <h2 className="display mx-auto mt-3 max-w-2xl text-[2rem] text-ivory sm:text-[2.6rem]">Hear about new offers first on WhatsApp</h2>
            <p className="mx-auto mt-4 max-w-lg text-[14.5px] text-beige/80">Diwali, Pongal and wedding-season boxes are announced to our WhatsApp list a few days early.</p>
            <a
              href={whatsappOrderLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-[12px] font-semibold tracking-[0.16em] text-white uppercase transition-[filter] hover:brightness-95"
            >
              <WhatsApp width={18} height={18} /> Message us on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Hero() {
  const { applyPromo, promo } = useStore()
  const [copied, setCopied] = useState(false)
  const applied = promo === WELCOME_CODE

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(WELCOME_CODE)
    } catch {
      /* clipboard blocked — the code is on screen anyway */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(120%_90%_at_80%_10%,#7A2A22_0%,#5D1713_45%,#3A0F0B_100%)] text-ivory">
      <img src="/images/logo/mark-light.png" alt="" aria-hidden className="pointer-events-none absolute -right-16 -bottom-20 w-[380px] opacity-[0.06] sm:w-[460px]" />
      <div className="container-site relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-[10px] font-semibold tracking-[0.16em] text-beige/70 uppercase">
            <Link to="/" className="hover:text-gold-soft">Home</Link> <span className="mx-1.5 text-gold">/</span> <span className="text-ivory">Special Offers</span>
          </nav>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="eyebrow !text-gold-soft">
            Special offers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="display mt-4 text-[2.6rem] leading-[1.05] text-ivory sm:text-6xl"
          >
            Sweeter with <span className="text-gold-soft">{PCT}% off</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-5 max-w-md text-[15px] leading-relaxed text-beige/85">
            Use our welcome code on any order of handmade Karupatti sweets, cakes and savories — and get free shipping with heritage packaging over {formatPrice(FREE_SHIPPING_THRESHOLD)}.
          </motion.p>
        </div>

        {/* coupon ticket */}
        <motion.div
          initial={{ opacity: 0, rotate: -3, y: 24 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative overflow-hidden rounded-[22px] bg-[#FFF9F0] p-6 text-espresso shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-8">
            {/* ticket notches */}
            <span className="absolute top-1/2 -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-[#5D1713]" aria-hidden />
            <span className="absolute top-1/2 -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-[#5D1713]" aria-hidden />
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">Welcome offer</p>
              <Tag size={18} className="text-gold" />
            </div>
            <p className="mt-3 font-serif text-[3.4rem] leading-none font-semibold text-cocoa sm:text-6xl">{PCT}% off</p>
            <p className="mt-2 text-[13px] text-cocoa-70">on your whole order · no minimum</p>
            <div className="my-6 border-t-2 border-dashed border-gold/35" />
            <div className="flex items-center gap-2">
              <span className="flex-1 rounded-lg border-2 border-dashed border-gold/60 bg-peach px-4 py-2.5 text-center font-serif text-2xl font-semibold tracking-[0.18em] text-espresso">{WELCOME_CODE}</span>
              <motion.button
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={copy}
                className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-lg bg-espresso text-ivory transition-colors hover:bg-cocoa"
                aria-label={copied ? 'Code copied' : 'Copy code'}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </motion.button>
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => applyPromo(WELCOME_CODE)}
              disabled={applied}
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                applied ? 'bg-[#3F6B2A] text-ivory' : 'bg-gold text-espresso hover:bg-gold-soft'
              }`}
            >
              {applied ? <><Check size={15} /> Applied to your bag</> : <><Sparkles size={15} /> Apply to my bag</>}
            </motion.button>
            <p className="mt-3 text-center text-[11px] text-cocoa-70" aria-live="polite">
              {copied ? 'Copied — paste it at checkout.' : applied ? 'The discount shows in your bag and at checkout.' : 'Or copy it and enter it at checkout.'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const PERKS = [
  { icon: Truck, title: 'Free shipping', text: `On every order above ${formatPrice(FREE_SHIPPING_THRESHOLD)}, anywhere in India.`, to: '/shop', cta: 'Start shopping' },
  { icon: Gift, title: 'Heritage tin packaging', text: `Complimentary keepsake packaging on orders above ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`, to: '/gifting', cta: 'See gift boxes' },
  { icon: Briefcase, title: 'Bulk & corporate pricing', text: 'Better rates on 25+ boxes, with your logo and a personal note.', to: '/corporate-gifting', cta: 'Get a quote' },
]

function Perks() {
  return (
    <section className="container-site -mt-px py-16 sm:py-20">
      <div className="grid gap-5 md:grid-cols-3">
        {PERKS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Link to={p.to} className="card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_24px_40px_-26px_rgba(43,18,13,0.5)] sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-peach text-gold ring-1 ring-gold/25 transition-colors duration-300 group-hover:bg-cocoa group-hover:text-gold-soft">
                <p.icon size={20} strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-serif text-[1.4rem] font-semibold text-espresso">{p.title}</h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-cocoa-70">{p.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                {p.cta} <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/** live progress towards free shipping, from the visitor's own bag */
function ShippingMeter() {
  const { subtotal, count, setCartOpen } = useStore()
  const left = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const pct = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)
  return (
    <section className="container-site">
      <Reveal>
        <div className="flex flex-col gap-5 rounded-[22px] bg-peach p-6 ring-1 ring-gold/25 sm:p-8 md:flex-row md:items-center md:gap-10">
          <div className="min-w-0 flex-1">
            <p className="eyebrow">Your bag</p>
            <p className="mt-2 font-serif text-[1.45rem] leading-snug font-semibold text-espresso sm:text-2xl">
              {count === 0
                ? `Add ${formatPrice(FREE_SHIPPING_THRESHOLD)} of treats for free shipping`
                : left > 0
                  ? `You’re ${formatPrice(left)} away from free shipping`
                  : 'You’ve unlocked free shipping & heritage packaging'}
            </p>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white ring-1 ring-gold/20">
              <motion.div
                className="h-full rounded-full bg-[linear-gradient(90deg,#A87935,#D9B77E)]"
                initial={{ width: 0 }}
                whileInView={{ width: `${pct * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: EASE }}
              />
            </div>
            <p className="mt-2 text-[12px] text-cocoa-70">
              {formatPrice(subtotal)} of {formatPrice(FREE_SHIPPING_THRESHOLD)}
            </p>
          </div>
          {count > 0 ? (
            <button type="button" onClick={() => setCartOpen(true)} className="btn btn-primary shrink-0 rounded-full">
              <ShoppingBag size={14} /> View my bag ({count})
            </button>
          ) : (
            <MagneticButton to="/shop" icon={ShoppingBag}>Shop all</MagneticButton>
          )}
        </div>
      </Reveal>
    </section>
  )
}
