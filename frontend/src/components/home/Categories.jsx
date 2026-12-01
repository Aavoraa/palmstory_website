import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import { EASE } from '../ui/Reveal'
import GoldUnderline from '../ui/GoldUnderline'
import { CATEGORIES, productsIn, productImage, formatPrice, fromPrice } from '../../data/products'

/*
 * Explore the Collection — minimal, shop-style.
 * Header row: heading on the left; text tabs (with a sliding underline that fills as the timer
 * runs) and "Shop all" on the right. Below, two columns: the round plate on a soft beige circle,
 * and the category name, one line, a "Shop" button and three product cards.
 * Motion kept from before: the plate turns like a wheel between categories, the circle's tint
 * blends, the text and cards fade across. Auto-advances; pauses on hover, focus or off-screen.
 * (Earlier layouts: design/backups/Categories-split-layout.jsx and Categories-stage-layout.jsx.)
 */
const SLIDES = {
  sweets: { plate: '/images/categories/menu-sweets.jpg', tint: '#F1E2CB', cta: 'Shop Sweets' },
  cakes: { plate: '/images/products/karupatti-plum-cake.jpg', tint: '#EBDCCB', cta: 'Shop Cakes' },
  savories: { plate: '/images/categories/menu-savories.jpg', tint: '#F2E6C9', cta: 'Shop Savories' },
}

const AUTO_MS = 6000
const T = { duration: 0.9, ease: EASE }

export default function Categories() {
  const cats = CATEGORIES.filter((c) => SLIDES[c.slug])
  const [[i, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.35 })

  const go = useCallback((n) => setState(([cur]) => [n, n > cur ? 1 : -1]), [])
  const next = useCallback(() => setState(([cur]) => [(cur + 1) % cats.length, 1]), [cats.length])
  const prev = useCallback(() => setState(([cur]) => [(cur - 1 + cats.length) % cats.length, -1]), [cats.length])

  useEffect(() => {
    if (paused || !inView) return
    const t = setTimeout(next, AUTO_MS)
    return () => clearTimeout(t)
  }, [i, paused, inView, next])

  const c = cats[i]
  const s = SLIDES[c.slug]
  const items = productsIn(c.slug)

  return (
    <section
      ref={ref}
      aria-labelledby="collection-h"
      aria-roledescription="carousel"
      className="relative bg-[#FDF9F3] py-16 sm:py-20 lg:flex lg:h-[calc(100svh-68px)] lg:min-h-[600px] lg:flex-col lg:py-8 xl:py-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }}
    >
      <div className="container-site lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
        {/* header row */}
        <div className="flex flex-col gap-6 border-b border-cocoa/10 pb-6 md:flex-row lg:pb-5 md:items-end md:justify-between">
          <div>
            <p className="eyebrow short:hidden">Our range</p>
            <motion.h2
              id="collection-h"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="mt-3 font-serif text-[2.2rem] leading-tight font-semibold text-espresso sm:text-[2.6rem] lg:text-[2.7rem] short:mt-0 short:text-[2.3rem]"
            >
              Explore the{' '}
              <span className="relative inline-block italic">
                Collection
                <GoldUnderline className="absolute -bottom-1.5 left-0 w-full" />
              </span>
            </motion.h2>
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end md:gap-10">
            <div className="flex gap-6 sm:gap-8" role="tablist" aria-label="Choose a collection">
              {cats.map((t, n) => {
                const on = n === i
                return (
                  <button
                    key={t.slug}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => go(n)}
                    className={`relative pb-2 text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors ${on ? 'text-espresso' : 'text-cocoa-70 hover:text-espresso'}`}
                  >
                    {t.name}
                    {on && (
                      <motion.span layoutId="collection-tab" className="absolute inset-x-0 -bottom-px h-[2px] overflow-hidden bg-cocoa/15" transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
                        <motion.span
                          key={`${i}-${paused}-${inView}`}
                          className="block h-full origin-left bg-gold"
                          initial={{ scaleX: paused || !inView ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: paused || !inView ? 0 : AUTO_MS / 1000, ease: 'linear' }}
                        />
                      </motion.span>
                    )}
                  </button>
                )
              })}
            </div>
            <Link to="/shop" className="link-lux hidden shrink-0 pb-2 text-[12px] font-semibold tracking-[0.14em] text-gold uppercase sm:inline">
              Shop all →
            </Link>
          </div>
        </div>

        {/* body */}
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:mt-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* plate */}
          <div className="relative mx-auto aspect-square w-[min(80vw,420px)] lg:w-[min(100%,440px,calc(100svh-290px))]">
            <motion.div aria-hidden="true" initial={false} animate={{ backgroundColor: s.tint }} transition={T} className="absolute inset-0 rounded-full" />
            <div className="absolute inset-[7%] overflow-hidden rounded-full">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={c.slug}
                  custom={dir}
                  variants={{
                    enter: (d) => ({ rotate: d > 0 ? 70 : -70, opacity: 0.5 }),
                    center: { rotate: 0, opacity: 1 },
                    exit: (d) => ({ rotate: d > 0 ? -70 : 70, opacity: 0.5 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 1, ease: [0.65, 0, 0.25, 1] }}
                  // wheel hub below the plate: plates turn in from the right, out to the left
                  style={{ transformOrigin: '50% 190%' }}
                  className="absolute inset-0"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.15}
                  onDragEnd={(e, { offset, velocity }) => {
                    if (offset.x < -50 || velocity.x < -400) next()
                    else if (offset.x > 50 || velocity.x > 400) prev()
                  }}
                >
                  <Link to={`/collections/${c.slug}`} aria-label={`${s.cta}`} draggable={false} className="group block h-full w-full overflow-hidden rounded-full bg-white p-[3.5%] shadow-[0_24px_50px_-28px_rgba(43,18,13,0.55)]">
                    <SmartImage
                      src={s.plate}
                      alt={`${c.name} from The Palm Story`}
                      art={c.art}
                      label={false}
                      className="h-full w-full rounded-full"
                      imgClassName="pointer-events-none transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
                    />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* text + products */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={c.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE }} aria-live="polite">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">{c.kicker}</p>
              <h3 className="mt-2 font-serif text-[2rem] leading-tight font-semibold text-espresso sm:text-[2.4rem] lg:text-[2.2rem] short:text-[1.9rem]">{c.title}</h3>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-cocoa-70 short:mt-2 short:line-clamp-2">{c.tagline}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 short:mt-4">
                <Link to={`/collections/${c.slug}`} className="btn btn-primary rounded-full !px-7">
                  {s.cta} <ArrowRight size={14} />
                </Link>
                <span className="text-[13px] text-cocoa-70">{items.length} handmade {items.length === 1 ? 'item' : 'items'}</span>
              </div>

              <ul className="no-scrollbar -mx-4 mt-9 flex snap-x lg:mt-7 lg:max-w-[660px] short:mt-5 snap-mandatory gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
                {items.slice(0, 3).map((p, n) => (
                  <motion.li
                    key={p.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.1 + n * 0.07, ease: EASE }}
                    className="w-[58vw] max-w-[220px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                  >
                    <Link to={`/product/${p.slug}`} className="group block">
                      <span className="block overflow-hidden rounded-xl bg-peach ring-1 ring-cocoa/5">
                        <SmartImage src={productImage(p)} alt={p.name} art={p.art} position={p.focus} label={false} className="aspect-square lg:aspect-[4/3]" imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]" />
                      </span>
                      <span className="mt-3 block line-clamp-2 text-[14px] leading-snug font-medium text-espresso group-hover:text-cocoa">{p.name}</span>
                      <span className="mt-1 block text-[13px] text-cocoa-70">from {formatPrice(fromPrice(p))}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
