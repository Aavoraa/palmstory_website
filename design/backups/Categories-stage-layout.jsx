import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Boxes, CakeSlice, Leaf } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import { EASE } from '../ui/Reveal'
import GoldUnderline from '../ui/GoldUnderline'
import { CATEGORIES, productsIn, productImage, formatPrice, fromPrice } from '../../data/products'

/*
 * Explore the Collection — a centred "stage".
 * The heading sits on the cream page like the other home sections. Below it, a rounded stage
 * card in the category's colours: the plate rests in the middle, half above the card like a dish
 * set on a table; the category story on the left; three real products on the right; round
 * thumbnails centred underneath.
 * Motion (same as before): the card's colours blend to the next category, the plate turns like a
 * wheel (swings in from the right, out to the left), the title slides, the underline under the
 * thumbnails slides and fills as the timer runs. Auto-advances; pauses on hover, focus or off-screen.
 * (The previous split layout is saved in design/backups/Categories-split-layout.jsx.)
 */
const SLIDES = {
  sweets: {
    title: ['SW', 'EE', 'TS'],
    plate: '/images/categories/menu-sweets.jpg',
    wash: '/images/categories/sweets.jpg',
    from: '#5D1713', // karupatti maroon
    to: '#7A2A1F',
    halo: '#D9B77E', // gold-soft
    ink: '#E2C089',
    cta: 'Discover Sweets',
    unit: 'Collections',
    Icon: Boxes,
  },
  cakes: {
    title: ['C', 'A', 'KES'],
    plate: '/images/products/karupatti-plum-cake.jpg',
    wash: '/images/categories/cakes.jpg',
    from: '#2B120D', // espresso
    to: '#4A2116',
    halo: '#C9A27A', // caramel beige
    ink: '#D9B77E',
    cta: 'Explore Cakes',
    unit: 'Bakes',
    Icon: CakeSlice,
  },
  savories: {
    title: ['SAV', 'O', 'RIES'],
    plate: '/images/categories/menu-savories.jpg',
    wash: '/images/categories/savories.jpg',
    from: '#5E3412', // dark antique gold
    to: '#94672B',
    halo: '#E3C48E',
    ink: '#F1D9A8',
    cta: 'Explore Savories',
    unit: 'Varieties',
    Icon: Leaf,
  },
}

const AUTO_MS = 5500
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
  const count = String(items.length).padStart(2, '0')

  return (
    <section
      ref={ref}
      aria-labelledby="collection-h"
      aria-roledescription="carousel"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FDF9F3_0%,#FBF0E1_55%,#FDF9F3_100%)] pt-16 pb-16 sm:pt-20 lg:pt-14 lg:pb-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }}
    >
      {/* heading on the cream page, like the other home sections */}
      <div className="container-site text-center">
        <motion.h2
          id="collection-h"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
          className="font-serif text-[2.4rem] leading-tight font-semibold text-espresso sm:text-5xl lg:text-[3.1rem]"
        >
          Explore the{' '}
          <span className="relative inline-block italic">
            Collection
            <GoldUnderline className="absolute -bottom-2 left-0 w-full sm:-bottom-3" />
          </span>
        </motion.h2>
        <p className="mx-auto mt-6 max-w-xl text-[15px] text-cocoa-70 sm:text-[16px]">Discover a world of traditional flavours, crafted with nature’s goodness.</p>
      </div>

      {/* the stage */}
      <div className="container-site mt-[clamp(10.5rem,31vw,13.5rem)] lg:mt-[11.5rem]">
        <motion.div
          initial={false}
          animate={{ backgroundImage: `linear-gradient(135deg, ${s.from} 0%, ${s.from} 45%, ${s.to} 100%)` }}
          transition={T}
          className="relative mx-auto max-w-[1240px] rounded-[34px] shadow-[0_40px_80px_-40px_rgba(43,18,13,0.7)] ring-1 ring-gold/30"
        >
          {/* faint category photo as texture inside the card */}
          <div className="absolute inset-0 overflow-hidden rounded-[34px]">
            <AnimatePresence initial={false}>
              <motion.img
                key={`wash-${c.slug}`}
                src={s.wash}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 0.16, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover mix-blend-soft-light"
              />
            </AnimatePresence>
            {/* gold hairline inside the edge */}
            <div className="absolute inset-3 rounded-[26px] ring-1 ring-gold-soft/25" />
          </div>

          {/* plate: centred, rising half out of the card */}
          <div className="relative mx-auto -mt-[clamp(7.5rem,24vw,10.5rem)] aspect-square w-[min(78vw,330px)] sm:w-[340px] lg:absolute lg:top-0 lg:left-1/2 lg:mt-0 lg:w-[min(30vw,400px)] lg:-translate-x-1/2 lg:-translate-y-[32%]">
            {/* soft glowing halo */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ backgroundColor: s.halo, boxShadow: `0 0 120px 40px ${s.halo}55` }}
              transition={T}
              className="absolute -inset-[7%] rounded-full opacity-90"
            />
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={c.slug}
                custom={dir}
                variants={{
                  enter: (d) => ({ rotate: d > 0 ? 42 : -42, opacity: 0.4 }),
                  center: { rotate: 0, opacity: 1 },
                  exit: (d) => ({ rotate: d > 0 ? -42 : 42, opacity: 0.4 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 1, ease: [0.65, 0, 0.25, 1] }}
                // the wheel's hub sits far below the plate: plates swing in from the right and out to the left
                style={{ transformOrigin: '50% 260%' }}
                className="absolute inset-0"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(e, { offset, velocity }) => {
                  if (offset.x < -50 || velocity.x < -400) next()
                  else if (offset.x > 50 || velocity.x > 400) prev()
                }}
              >
                <Link to={`/collections/${c.slug}`} aria-label={`${s.cta} — ${c.name}`} draggable={false} className="group block h-full w-full">
                  <motion.div
                    initial={{ rotate: -25 }}
                    animate={{ rotate: 0 }}
                    transition={{ duration: 1.2, ease: EASE }}
                    className="h-full w-full overflow-hidden rounded-full bg-white p-[4.5%] shadow-[0_34px_60px_-26px_rgba(0,0,0,0.65),inset_0_-10px_30px_rgba(0,0,0,0.12)]"
                  >
                    <SmartImage
                      src={s.plate}
                      alt={`${c.name} from The Palm Story`}
                      art={c.art}
                      label={false}
                      className="h-full w-full rounded-full"
                      imgClassName="pointer-events-none transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
                    />
                  </motion.div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* story (left) · products (right) */}
          <div className="relative grid gap-10 px-6 pt-10 pb-8 sm:px-10 lg:min-h-[430px] lg:grid-cols-[minmax(0,1fr)_min(30vw,400px)_minmax(0,1fr)] lg:gap-8 lg:px-12 lg:pt-14 lg:pb-10">
            <div className="text-center lg:pt-2 lg:text-left">
              <div className="h-[clamp(2.9rem,7vw,4.6rem)] overflow-hidden" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={c.slug}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="font-serif text-[clamp(2.5rem,5.4vw,4rem)] leading-[1.08] font-semibold tracking-[0.02em]"
                  >
                    <motion.span initial={false} animate={{ color: s.ink }} transition={T}>{s.title[0]}</motion.span>
                    <span className="text-ivory italic">{s.title[1]}</span>
                    <motion.span initial={false} animate={{ color: s.ink }} transition={T}>{s.title[2]}</motion.span>
                    <span className="sr-only"> — {c.name}</span>
                  </motion.p>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={c.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: EASE }}>
                  <p className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase">{c.kicker}</p>
                  <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-ivory/90 lg:mx-0">{c.tagline}</p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start">
                    <Link
                      to={`/collections/${c.slug}`}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3 text-[14px] font-semibold text-espresso shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] transition-colors hover:bg-white"
                    >
                      {s.cta}
                      <ArrowRight size={16} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <span className="flex items-center gap-2 text-[13px] font-medium text-ivory/85">
                      <s.Icon size={18} strokeWidth={1.5} /> {count} {s.unit}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* space under the plate on desktop */}
            <div className="hidden lg:block" aria-hidden="true" />

            <div className="lg:pt-2">
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase lg:text-left">Favourites</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul key={c.slug} className="mt-3 space-y-2.5" initial="hide" animate="show" exit="hide">
                  {items.slice(0, 3).map((p, n) => (
                    <motion.li
                      key={p.slug}
                      variants={{ hide: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0 } }}
                      transition={{ duration: 0.4, delay: n * 0.07, ease: EASE }}
                    >
                      <Link
                        to={`/product/${p.slug}`}
                        className="group flex items-center gap-3 rounded-2xl bg-ivory/[0.07] p-2.5 pr-4 ring-1 ring-gold-soft/15 transition-colors hover:bg-ivory/[0.14]"
                      >
                        <SmartImage src={productImage(p)} alt="" art={p.art} position={p.focus} label={false} className="h-12 w-12 shrink-0 rounded-full ring-2 ring-ivory/70" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-serif text-[15px] font-semibold text-ivory">{p.name}</span>
                          <span className="block text-[12px] text-gold-soft">from {formatPrice(fromPrice(p))}</span>
                        </span>
                        <ArrowUpRight size={16} className="shrink-0 text-ivory/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ivory" />
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>

          {/* round thumbnails, centred */}
          <div className="relative flex justify-center gap-5 border-t border-ivory/10 px-6 pt-6 pb-7 sm:gap-8" role="tablist" aria-label="Choose a collection">
            {cats.map((t, n) => {
              const on = n === i
              return (
                <button key={t.slug} type="button" role="tab" aria-selected={on} aria-label={t.name} onClick={() => go(n)} className="group relative flex flex-col items-center gap-2.5 pb-3 outline-none">
                  <motion.span
                    animate={{ scale: on ? 1.08 : 1, y: on ? -3 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className={`block overflow-hidden rounded-full shadow-[0_12px_24px_-12px_rgba(0,0,0,0.6)] ring-[3px] transition-[box-shadow] duration-300 group-focus-visible:ring-gold-soft ${on ? 'ring-ivory' : 'ring-ivory/40 group-hover:ring-ivory/80'}`}
                  >
                    <SmartImage src={SLIDES[t.slug].plate} alt="" art={t.art} label={false} className="h-14 w-14 sm:h-16 sm:w-16" />
                  </motion.span>
                  <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${on ? 'text-ivory' : 'text-ivory/60 group-hover:text-ivory'}`}>{t.name}</span>
                  {on && (
                    <motion.span layoutId="collection-underline" className="absolute right-1 bottom-0 left-1 h-[3px] overflow-hidden rounded-full bg-ivory/30" transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
                      <motion.span
                        key={`${i}-${paused}-${inView}`}
                        className="block h-full origin-left rounded-full bg-gold-soft"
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
        </motion.div>
      </div>
    </section>
  )
}
