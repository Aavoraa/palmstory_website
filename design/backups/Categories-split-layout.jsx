import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ArrowRight, Boxes, CakeSlice, Leaf } from 'lucide-react'
import SmartImage from '../ui/SmartImage'
import { EASE } from '../ui/Reveal'
import { CATEGORIES, productsIn } from '../../data/products'
import GoldUnderline from '../ui/GoldUnderline'

/*
 * Explore the Collection — a colour-shifting carousel (layout and motion from the reference video).
 * Each category has its own palette: the page wash, the organic blob, the backdrop circle and the
 * title all blend to the next colour. The big round plate on the right turns like a wheel —
 * the current one swings up and out, the next swings in from below. Round thumbnails underneath,
 * with an underline that slides to the active one. Auto-advances; pauses on hover, focus or off-screen.
 */
const SLIDES = {
  sweets: {
    title: ['SW', 'EE', 'TS'],
    plate: '/images/categories/menu-sweets.jpg',
    wash: '/images/categories/sweets.jpg',
    bg: '#FBF0E1', // peach
    blob: '#5D1713', // karupatti maroon
    blob2: '#7A2A1F',
    ring: '#D9B77E', // gold-soft
    ink: '#E2C089',
    cta: 'Discover Sweets',
    unit: 'Collections',
    Icon: Boxes,
  },
  cakes: {
    title: ['C', 'A', 'KES'],
    plate: '/images/products/karupatti-plum-cake.jpg',
    wash: '/images/categories/cakes.jpg',
    bg: '#F3E6D6', // warm sand
    blob: '#2B120D', // espresso
    blob2: '#4A2116',
    ring: '#C9A27A', // caramel beige
    ink: '#D9B77E',
    cta: 'Explore Cakes',
    unit: 'Bakes',
    Icon: CakeSlice,
  },
  savories: {
    title: ['SAV', 'O', 'RIES'],
    plate: '/images/categories/menu-savories.jpg',
    wash: '/images/categories/savories.jpg',
    bg: '#F7EDDC', // ivory cream
    blob: '#6B3A14', // dark antique gold
    blob2: '#A87935', // antique gold
    ring: '#E3C48E',
    ink: '#F1D9A8',
    cta: 'Explore Savories',
    unit: 'Varieties',
    Icon: Leaf,
  },
}

// organic shape behind the words, and its curved edge on its own (for the glow and gold line)
const BLOB = 'M0 0 H 930 C 990 60, 1000 170, 930 240 C 860 310, 700 300, 640 380 C 570 470, 640 560, 590 650 C 545 730, 420 770, 300 750 C 190 732, 120 690, 0 720 Z'
const EDGE = 'M930 0 C 990 60, 1000 170, 930 240 C 860 310, 700 300, 640 380 C 570 470, 640 560, 590 650 C 545 730, 420 770, 300 750 C 190 732, 120 690, 0 720'

const AUTO_MS = 5500
const T = { duration: 0.9, ease: EASE }

export default function Categories() {
  const cats = CATEGORIES.filter((c) => SLIDES[c.slug])
  const [[i, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })

  const go = useCallback((n, d) => setState(([cur]) => [((n % cats.length) + cats.length) % cats.length, d ?? (n > cur ? 1 : -1)]), [cats.length])
  const next = useCallback(() => setState(([cur]) => [(cur + 1) % cats.length, 1]), [cats.length])
  const prev = useCallback(() => setState(([cur]) => [(cur - 1 + cats.length) % cats.length, -1]), [cats.length])

  // auto-advance while visible and not being interacted with
  useEffect(() => {
    if (paused || !inView) return
    const t = setTimeout(next, AUTO_MS)
    return () => clearTimeout(t)
  }, [i, paused, inView, next])

  const c = cats[i]
  const s = SLIDES[c.slug]
  const count = String(productsIn(c.slug).length).padStart(2, '0')

  return (
    <motion.section
      ref={ref}
      aria-labelledby="collection-h"
      aria-roledescription="carousel"
      initial={false}
      animate={{ backgroundColor: s.bg }}
      transition={T}
      className="relative isolate overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }}
    >
      {/* organic blob behind the words */}
      <svg viewBox="0 0 1000 760" preserveAspectRatio="none" className="absolute inset-y-0 left-0 -z-10 h-full w-full overflow-visible lg:w-[68%]" aria-hidden="true">
        <defs>
          <linearGradient id="collection-blob" x1="0" y1="0" x2="1" y2="0.35">
            <motion.stop offset="0" initial={false} animate={{ stopColor: s.blob }} transition={T} />
            <motion.stop offset="0.62" initial={false} animate={{ stopColor: s.blob }} transition={T} />
            <motion.stop offset="1" initial={false} animate={{ stopColor: s.blob2 }} transition={T} />
          </linearGradient>
          <filter id="collection-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>
        {/* soft glow so the dark shape melts into the light wash */}
        <motion.path
          d={EDGE}
          fill="none"
          strokeWidth="70"
          filter="url(#collection-glow)"
          initial={false}
          animate={{ stroke: s.blob2 }}
          transition={T}
          opacity="0.55"
        />
        <path d={BLOB} fill="url(#collection-blob)" />
        {/* fine gold line on the edge (brand detail, like the journey band) */}
        <path d={EDGE} fill="none" stroke="#D9B77E" strokeWidth="2" opacity="0.75" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* faint oversized photo of the category, behind the text */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`wash-${c.slug}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 0.5, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-full mix-blend-soft-light lg:w-[62%]"
          style={{ maskImage: 'linear-gradient(90deg,#000 55%,transparent)', WebkitMaskImage: 'linear-gradient(90deg,#000 55%,transparent)' }}
        >
          <img src={s.wash} alt="" className="h-full w-full object-cover blur-[1.5px] grayscale-[35%]" />
        </motion.div>
      </AnimatePresence>

      {/* backdrop circle behind the plate */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ backgroundColor: s.ring, boxShadow: `0 0 160px 70px ${s.ring}66` }}
        transition={T}
        className="absolute -right-[22%] -bottom-[38%] -z-10 hidden aspect-square w-[62%] rounded-full lg:block"
      />

      <div className="container-site relative grid min-h-[min(100svh,780px)] items-center gap-6 py-14 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-4 lg:py-12">
        {/* words */}
        <div className="relative z-10">
          {/* primary section heading */}
          <motion.h2
            id="collection-h"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
            className="font-serif text-[2.4rem] leading-[1.08] font-semibold text-ivory [text-shadow:0_2px_18px_rgba(0,0,0,0.18)] sm:text-5xl lg:text-[3.1rem]"
          >
            Explore the{' '}
            <span className="relative inline-block italic">
              Collection
              <GoldUnderline tone="light" className="absolute -bottom-2 left-0 w-full sm:-bottom-3" />
            </span>
          </motion.h2>
          <p className="mt-6 max-w-md text-[14.5px] text-ivory/85 sm:text-[15px]">Discover a world of traditional flavours, crafted with nature’s goodness.</p>

          <div className="mt-7 h-[clamp(2.9rem,7.5vw,5.4rem)] overflow-hidden border-t border-ivory/25 pt-1 lg:mt-8" aria-live="polite">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.p
                key={c.slug}
                custom={dir}
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.55, ease: EASE }}
                className="font-serif text-[clamp(2.5rem,6.6vw,4.7rem)] leading-[1.05] font-semibold tracking-[0.02em]"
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
              <p className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-ivory/85 uppercase">{c.kicker}</p>
              <p className="mt-3 max-w-[30rem] text-[15px] leading-relaxed font-medium text-ivory [text-shadow:0_1px_10px_rgba(0,0,0,0.18)] sm:text-[16.5px]">{c.tagline}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to={`/collections/${c.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3 text-[14px] font-semibold text-espresso shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] transition-colors hover:bg-white"
                >
                  {s.cta}
                  <ArrowRight size={16} strokeWidth={1.8} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <span className="flex items-center gap-2 text-[13px] font-medium text-ivory">
                  <s.Icon size={18} strokeWidth={1.5} /> {count} {s.unit}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* round thumbnails + sliding underline */}
          <div className="mt-8 flex items-start gap-4 sm:gap-6" role="tablist" aria-label="Choose a collection">
            {cats.map((t, n) => {
              const on = n === i
              return (
                <button
                  key={t.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={t.name}
                  onClick={() => go(n)}
                  className="group relative flex flex-col items-center gap-3 pb-3 outline-none"
                >
                  <motion.span
                    animate={{ scale: on ? 1.08 : 1, y: on ? -4 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className={`block overflow-hidden rounded-full shadow-[0_14px_26px_-12px_rgba(0,0,0,0.55)] ring-4 transition-[box-shadow] duration-300 group-focus-visible:ring-gold-soft ${on ? 'ring-ivory' : 'ring-ivory/55 group-hover:ring-ivory/85'}`}
                  >
                    <SmartImage src={SLIDES[t.slug].plate} alt="" art={t.art} label={false} className="h-16 w-16 sm:h-[76px] sm:w-[76px]" />
                  </motion.span>
                  <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${on ? 'text-ivory' : 'text-ivory/70 group-hover:text-ivory'}`}>{t.name}</span>
                  {on && (
                    <motion.span layoutId="collection-underline" className="absolute right-1 bottom-0 left-1 h-[3px] overflow-hidden rounded-full bg-ivory/35" transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
                      {/* fills while the slide is showing (auto-advance timer) */}
                      <motion.span
                        key={`${i}-${paused}-${inView}`}
                        className="block h-full origin-left rounded-full bg-ivory"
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
        </div>

        {/* the turning plate */}
        <div className="relative -mr-[18vw] aspect-square w-[92vw] max-w-[560px] justify-self-end sm:-mr-[10vw] sm:w-[70vw] lg:mr-[-4vw] lg:w-full lg:max-w-[min(620px,82svh)]">
          {/* mobile backdrop circle */}
          <motion.div initial={false} animate={{ backgroundColor: s.ring, boxShadow: `0 0 90px 36px ${s.ring}66` }} transition={T} className="absolute inset-[6%] rounded-full lg:hidden" aria-hidden="true" />
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={c.slug}
              custom={dir}
              variants={{
                enter: (d) => ({ rotate: d > 0 ? -75 : 75, opacity: 0.6 }),
                center: { rotate: 0, opacity: 1 },
                exit: (d) => ({ rotate: d > 0 ? 75 : -75, opacity: 0.6 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 1, ease: [0.65, 0, 0.25, 1] }}
              // the wheel's hub sits far below-right, so the plate swings in from below and out over the top
              style={{ transformOrigin: '135% 135%' }}
              className="absolute inset-0"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(e, { offset, velocity }) => {
                if (offset.x < -50 || velocity.x < -400) next()
                else if (offset.x > 50 || velocity.x > 400) prev()
              }}
            >
              <Link to={`/collections/${c.slug}`} aria-label={`${s.cta} — ${c.name}`} draggable={false} className="group block h-full w-full rounded-full p-[3.5%]">
                <motion.div
                  initial={{ rotate: -25 }}
                  animate={{ rotate: 0 }}
                  transition={{ duration: 1.2, ease: EASE }}
                  className="h-full w-full overflow-hidden rounded-full bg-white p-[4.5%] shadow-[0_40px_70px_-30px_rgba(0,0,0,0.55),inset_0_-10px_30px_rgba(0,0,0,0.12)]"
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
      </div>
    </motion.section>
  )
}
