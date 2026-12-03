import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDown, ArrowRight, ShoppingBag, Gift, Package, Sparkles, BookOpen } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'
import { STORY } from '../../data/site'
import { scrollToY } from '../../lib/smoothScroll'

/*
 * Our Story — five pinned, full-screen chapter scenes (layout from the design screens).
 * Each scene: a photo on one side that wipes open and slowly settles (and leans with the
 * cursor on desktop), real text on the other side that builds up as you scroll —
 * eyebrow, title rising out of a mask, gold rule drawing, the sentence lighting up word by
 * word, the notes, then the call-to-action buttons. A chapter rail on the left tracks
 * progress and jumps to any chapter.
 */
const SCENES = [
  {
    photo: '/images/story/scene-1.webp?v=20261201',
    side: 'right',
    bg: 'linear-gradient(90deg,#FBF1E6 0%,#FAEAD8 50%,#F8E2C6 100%)',
    cta: { label: 'Shop Karupatti sweets', to: '/', icon: ShoppingBag },
  },
  {
    photo: '/images/story/scene-2.webp?v=20261201',
    side: 'left',
    dark: true,
    bg: 'radial-gradient(110% 90% at 85% 25%,#4A2414 0%,#2B150B 55%,#1C0D06 100%)',
    cta: { label: 'Order Karupatti in bulk', to: '/contact?topic=bulk-karupatti', icon: Package },
  },
  {
    photo: '/images/story/scene-3.webp?v=20261201',
    side: 'left',
    bg: 'linear-gradient(90deg,#F7E3C9 0%,#FCEEDC 45%,#FDF3E6 100%)',
    cta: { label: 'Explore the sweets', to: '/', icon: Sparkles },
  },
  {
    photo: '/images/story/scene-4.webp?v=20261201',
    side: 'right',
    bg: 'linear-gradient(90deg,#FDF3E6 0%,#FDF0DF 55%,#F7E2C7 100%)',
    cta: { label: 'Shop our creations', to: '/', icon: ShoppingBag },
  },
  {
    photo: '/images/story/scene-5.webp?v=20261201',
    side: 'left',
    bg: 'linear-gradient(90deg,#F6E2C8 0%,#FDEEDC 45%,#FEF3E7 100%)',
    cta: { label: 'Explore gifting', to: '/gifting', icon: Gift },
    last: true,
  },
]

export default function StoryChapters() {
  const ref = useRef(null)
  const sections = useRef([])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(STORY.length - 1, Math.max(0, Math.floor(v * STORY.length)))))
  const railFill = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const dark = SCENES[active]?.dark

  // jump to a chapter, landing where its text has fully built up
  const goTo = (i) => {
    const el = sections.current[i]
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    scrollToY(top + (el.offsetHeight - window.innerHeight) * 0.62)
  }

  return (
    <div ref={ref} className="relative">
      {/* chapter rail (desktop) — click to jump */}
      <div className="pointer-events-none sticky top-0 z-20 hidden h-0 lg:block">
        <nav aria-label="Story chapters" className="absolute top-[50vh] left-[max(1.5rem,calc((100vw-1440px)/2+1.5rem))] -translate-y-1/2">
          <div className="relative flex flex-col gap-6 pl-5">
            <div className={`absolute top-1 bottom-1 left-0 w-px transition-colors duration-500 ${dark ? 'bg-ivory/20' : 'bg-cocoa/15'}`}>
              <motion.div className="w-px bg-gold" style={{ height: railFill }} />
            </div>
            {STORY.map((s, i) => {
              const on = i === active
              return (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={on ? 'step' : undefined}
                  className={`group pointer-events-auto flex items-center gap-3 text-left text-[10px] tracking-[0.24em] uppercase transition-colors duration-500 ${
                    on ? (dark ? 'text-ivory' : 'text-cocoa') : dark ? 'text-ivory/40 hover:text-ivory/80' : 'text-cocoa/35 hover:text-cocoa/70'
                  }`}
                >
                  <span className={`font-serif text-sm tracking-normal ${on ? 'text-gold' : ''}`}>{s.n}</span>
                  <span className={`transition-all duration-500 ${on ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`}>{s.title.replace(/^The /, '')}</span>
                </button>
              )
            })}
          </div>
        </nav>
      </div>

      {STORY.map((s, i) => (
        <Scene key={s.n} s={s} scene={SCENES[i]} sectionRef={(el) => (sections.current[i] = el)} onNext={() => goTo(i + 1)} />
      ))}
    </div>
  )
}

function Scene({ s, scene, sectionRef, onNext }) {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // as the scene slides into view (before it pins), so the photo is already opening on arrival
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const right = scene.side === 'right'
  const dark = scene.dark
  const words = s.text.split(' ')

  // photo: wipes open from its inner edge, zooms out slowly, drifts a little
  const clip = useTransform(arrive, [0.25, 1], right ? ['inset(0% 0% 0% 60%)', 'inset(0% 0% 0% 0%)'] : ['inset(0% 60% 0% 0%)', 'inset(0% 0% 0% 0%)'])
  const photoScale = useTransform(p, [0, 1], [1.16, 1.02])
  const photoX = useTransform(p, [0, 1], right ? ['2%', '-2%'] : ['-2%', '2%'])
  // cursor lean (desktop pointers only)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const leanX = useSpring(mx, { stiffness: 60, damping: 18 })
  const leanY = useSpring(my, { stiffness: 60, damping: 18 })
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width - 0.5) * -18)
    my.set(((e.clientY - r.top) / r.height - 0.5) * -12)
  }

  // text builds up
  const eyeO = useTransform(p, [0.0, 0.08], [0, 1])
  const eyeSpace = useTransform(p, [0.0, 0.12], ['0.6em', '0.3em'])
  const titleY = useTransform(p, [0.02, 0.15], ['105%', '0%'])
  const rule = useTransform(p, [0.12, 0.24], [0, 1])
  const notesO = useTransform(p, [0.58, 0.68], [0, 1])
  const notesY = useTransform(p, [0.58, 0.68], [14, 0])
  const ctaO = useTransform(p, [0.64, 0.74], [0, 1])
  const ctaY = useTransform(p, [0.64, 0.74], [18, 0])
  const numY = useTransform(p, [0, 1], ['20%', '-20%'])

  const ink = dark ? 'text-ivory' : 'text-espresso'
  const soft = dark ? 'text-ivory/75' : 'text-cocoa-70'
  const CtaIcon = scene.cta.icon

  return (
    <section
      ref={(el) => {
        ref.current = el
        sectionRef(el)
      }}
      className="relative h-[175vh]"
      aria-label={`Chapter ${s.n}: ${s.title}`}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ background: scene.bg }} onPointerMove={onMove}>
        {/* photo */}
        <motion.div
          style={{ clipPath: clip }}
          // the soft fade lives on this fixed frame (not on the zooming/drifting photo inside it),
          // so the faded edge always sits exactly where the photo meets the text side
          className={`absolute inset-x-0 top-0 h-[54svh] land:inset-y-0 land:h-auto land:w-[44%] lg:inset-y-0 lg:h-auto lg:w-[60%] ${right ? 'land:right-0 land:left-auto lg:right-0 lg:left-auto' : 'land:left-0 land:right-auto lg:left-0 lg:right-auto'} ${
            right
              ? '[mask-image:linear-gradient(180deg,#000_55%,rgba(0,0,0,0.6)_75%,transparent)] land:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.55)_18%,#000_42%)] lg:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.35)_12%,rgba(0,0,0,0.8)_28%,#000_42%)]'
              : '[mask-image:linear-gradient(180deg,#000_55%,rgba(0,0,0,0.6)_75%,transparent)] land:[mask-image:linear-gradient(270deg,transparent_0%,rgba(0,0,0,0.55)_18%,#000_42%)] lg:[mask-image:linear-gradient(270deg,transparent_0%,rgba(0,0,0,0.35)_12%,rgba(0,0,0,0.8)_28%,#000_42%)]'
          }`}
        >
          <motion.div style={{ x: leanX, y: leanY }} className="absolute -inset-4">
            <motion.img
              src={scene.photo}
              alt=""
              style={{ scale: photoScale, x: photoX }}
              className={`h-full w-full object-cover ${right ? 'object-[30%_center]' : 'object-[65%_center]'}`}
            />
          </motion.div>
        </motion.div>

        {/* oversized chapter numeral behind the text */}
        <motion.span
          aria-hidden="true"
          style={{ y: numY }}
          className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 font-serif text-[22vw] leading-none text-transparent lg:block ${right ? 'left-[30%]' : 'right-[-2vw]'} ${
            dark ? '[-webkit-text-stroke:1px_rgba(217,183,126,0.18)]' : '[-webkit-text-stroke:1px_rgba(168,121,53,0.16)]'
          }`}
        >
          {s.n}
        </motion.span>

        {/* words */}
        <div className="relative flex h-full items-end pb-[max(1.5rem,env(safe-area-inset-bottom))] land:items-center land:pt-14 land:pb-2 lg:items-center lg:pb-0">
          <div className={`container-site w-full ${right ? 'lg:pl-[232px]' : 'land:flex land:justify-end lg:flex lg:justify-end'}`}>
            <div className={`max-w-xl land:w-[54%] lg:w-[44%] lg:max-w-[580px] ${right ? '' : 'lg:pl-6'}`}>
              <motion.p style={{ opacity: eyeO, letterSpacing: eyeSpace }} className="text-[10.5px] font-semibold text-gold uppercase sm:text-[11px]">
                Chapter {s.n} · {s.tag}
              </motion.p>
              <h2 className="mt-2 overflow-hidden pb-[0.08em] sm:mt-3">
                <motion.span style={{ y: titleY }} className={`block font-serif text-[2rem] leading-[1.05] font-semibold sm:text-5xl land:text-[1.7rem] lg:text-[3.6rem] xl:text-[4rem] ${ink}`}>
                  {s.title}
                </motion.span>
              </h2>
              <motion.span style={{ scaleX: rule }} className="mt-3 block h-[2px] w-16 origin-left bg-gold sm:mt-4 land:mt-2" />
              <p className={`mt-3 font-serif text-[1.08rem] leading-[1.45] sm:mt-5 sm:text-[1.55rem] land:mt-2 land:text-[0.95rem] lg:text-[1.75rem] ${ink}`}>
                {words.map((w, k) => (
                  <Word key={k} p={p} range={[0.16 + (k / words.length) * 0.4, 0.16 + ((k + 1) / words.length) * 0.4]} dim={dark ? 0.22 : 0.16}>
                    {w}
                  </Word>
                ))}
              </p>
              {s.notes && (
                <motion.p style={{ opacity: notesO, y: notesY }} className={`mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium tracking-[0.2em] uppercase sm:mt-5 sm:text-[11px] land:hidden ${soft}`}>
                  {s.notes.map((n, k) => (
                    <span key={n} className="flex items-center gap-3">
                      {k > 0 && <span className="h-1 w-1 rounded-full bg-gold" />}
                      {n}
                    </span>
                  ))}
                </motion.p>
              )}
              {/* calls to action */}
              <motion.div style={{ opacity: ctaO, y: ctaY }} className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7 land:mt-3">
                <MagneticButton to={scene.cta.to} icon={CtaIcon} className="px-5! py-3! text-[11px]! tracking-[0.14em]! sm:px-7! sm:py-3.5!">
                  {scene.cta.label}
                </MagneticButton>
                {scene.last ? (
                  <Link to="/about" className={`group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase ${dark ? 'text-ivory/85 hover:text-ivory' : 'text-cocoa hover:text-espresso'}`}>
                    <BookOpen size={15} strokeWidth={1.6} /> About us
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={onNext}
                    className={`group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase ${dark ? 'text-ivory/85 hover:text-ivory' : 'text-cocoa hover:text-espresso'}`}
                  >
                    Next chapter
                    <span className={`grid h-7 w-7 place-items-center rounded-full ring-1 transition-transform group-hover:translate-y-0.5 ${dark ? 'ring-ivory/40' : 'ring-cocoa/30'}`}>
                      <ArrowDown size={13} />
                    </span>
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Word({ p, range, dim, children }) {
  const opacity = useTransform(p, range, [dim, 1])
  const y = useTransform(p, range, [6, 0])
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.26em] inline-block">
      {children}
    </motion.span>
  )
}
