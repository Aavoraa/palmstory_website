import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Gift, PenLine, BadgeCheck, Truck, Briefcase } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'
import { EASE } from '../ui/Reveal'
import GoldUnderline from '../ui/GoldUnderline'

const FEATURES = [
  [Gift, 'Wax Seal Stamping', 'Add a signature touch on every keepsake box.'],
  [PenLine, 'Handwritten Notes', 'Your message, written by hand on cards and notecards.'],
  [BadgeCheck, 'Keepsake Tins', 'Cherished and collectible even after the sweets are gone.'],
  [Truck, 'Express Delivery', 'Festive orders and corporate gifts, packed fresh and dispatched within 48 hours.'],
]

// standard reveal: fade + rise, once, as it scrolls into view
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: EASE },
})

/**
 * "Gift a Little Tradition." — the gifting suite.
 * Text and feature cards fade up in sequence. On the right, the gift video opens
 * like a portal as you scroll (circle grows from the centre with a gold ring),
 * zooms gently into place and drifts. Clean 9:16 frame with rounded corners that
 * fills the right side's full height; no text on it. Plays only while on screen.
 */
export default function GiftingBanner() {
  return (
    <section aria-labelledby="gift-h" className="container-site relative py-16 lg:py-10">
      <motion.div
        {...reveal()}
        className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#FCF5EA] via-[#FBF1E4] to-[#F6E8D6] p-5 shadow-[0_30px_70px_-45px_rgba(43,18,13,0.5)] ring-1 ring-gold/15 sm:p-8 lg:p-10"
      >
        {/* palm leaf, top-right */}
        <img
          src="/images/journey/palm-leaf.webp?v=20261201"
          alt=""
          aria-hidden="true"
          style={{ maskImage: 'radial-gradient(ellipse 70% 80% at 70% 30%, #000 30%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 70% 30%, #000 30%, transparent 100%)' }}
          className="pointer-events-none absolute -top-4 -right-4 z-20 w-52 origin-top-right mix-blend-multiply sm:w-72 lg:w-80"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:items-stretch lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.44fr)]">
          {/* ── left: story + features + CTAs ── */}
          <div className="relative z-10">
            <motion.p {...reveal(0.05)} className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] text-espresso uppercase">
              <Gift size={26} strokeWidth={1.3} className="text-gold" />
              The royal gifting suite
              <span className="hidden h-px w-40 bg-gradient-to-r from-gold to-transparent sm:block" />
            </motion.p>

            <motion.h2 id="gift-h" {...reveal(0.12)} className="mt-5 font-serif leading-[1.02] font-semibold">
              <span className="block text-[2.6rem] text-espresso sm:text-[3.4rem] xl:text-[3.9rem]">Gift a Little</span>
              {/* standard gold underline directly under "Tradition." */}
              <span className="relative inline-block pb-3 sm:pb-4">
                <span className="block text-[2.9rem] text-cocoa sm:text-[3.8rem] xl:text-[4.4rem]">Tradition.</span>
                <GoldUnderline delay={0.5} className="absolute bottom-0 left-0 w-full" />
              </span>
            </motion.h2>

            <motion.p {...reveal(0.2)} className="mt-3 max-w-xl text-[15px] leading-relaxed text-espresso/85 sm:text-[16.5px]">
              Celebrate meaningful moments with thoughtfully crafted sweets, beautifully presented for weddings, festivals and corporate milestones.
            </motion.p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {FEATURES.map(([Icon, t, d], i) => (
                <motion.li
                  key={t}
                  {...reveal(0.25 + i * 0.08)}
                  className="group flex gap-3.5 rounded-2xl bg-white/85 p-4 shadow-[0_10px_30px_-22px_rgba(43,18,13,0.5)] ring-1 ring-gold/10 transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_18px_36px_-20px_rgba(43,18,13,0.5)]"
                >
                  <Icon size={30} strokeWidth={1.2} className="mt-0.5 shrink-0 text-gold" />
                  <div>
                    <h3 className="font-serif text-[1.08rem] font-semibold text-espresso">{t}</h3>
                    <p className="mt-1 text-[12.5px] leading-snug text-espresso/75">{d}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.div {...reveal(0.5)} className="mt-7 flex flex-wrap gap-3">
              <MagneticButton to="/gifting" icon={Gift} className="!gap-2.5 !px-5 !tracking-[0.14em] xl:!px-6">Explore luxury gifting</MagneticButton>
              <MagneticButton to="/contact" icon={Briefcase} variant="outline" className="!gap-2.5 !px-5 !tracking-[0.14em] xl:!px-6">Corporate inquiry</MagneticButton>
            </motion.div>
          </div>

          {/* ── right: the gift video, 9:16, as tall as the text column (top level with the
               eyebrow, bottom level with the buttons); nothing on top of it ── */}
          <div className="relative flex justify-center lg:h-full lg:items-center lg:justify-end lg:[container-type:size]">
            <GiftVideo />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

const GIFT_VIDEO = '/videos/gifting-box.mp4'
const GIFT_POSTER = '/images/brand/gift-box-open.webp?v=20261201'

/** Portrait (9:16) gift video, revealed by scroll */
function GiftVideo() {
  const wrap = useRef(null)
  const video = useRef(null)

  // reveal while the frame scrolls up to the middle of the screen
  const { scrollYProgress: inP } = useScroll({ target: wrap, offset: ['start 0.95', 'center 0.55'] })
  const p = useSpring(inP, { stiffness: 90, damping: 24, mass: 0.4 })
  // and a gentle drift while the whole frame passes by
  const { scrollYProgress: pass } = useScroll({ target: wrap, offset: ['start end', 'end start'] })

  const radius = useTransform(p, [0, 1], ['14%', '100%']) // 100% = fully open, nothing clipped
  const clip = useTransform(radius, (r) => `circle(${r} at 50% 46%)`)
  const scale = useTransform(p, [0, 1], [1.28, 1])
  const rotate = useTransform(p, [0, 1], [-5, 0])
  const ringScale = useTransform(p, [0, 1], [0.32, 1.12])
  const ringO = useTransform(p, [0, 0.15, 0.8, 1], [0, 0.9, 0.5, 0])
  const driftY = useTransform(pass, [0, 1], ['-4%', '4%'])
  const glowA = useTransform(pass, [0, 1], ['30%', '-30%'])
  const glowB = useTransform(pass, [0, 1], ['-20%', '25%'])

  // play only while visible
  useEffect(() => {
    const v = video.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.15 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={wrap}
      className="relative aspect-[9/16] w-full max-w-[320px] sm:max-w-[340px] lg:w-[min(100cqw,calc(100cqh*9/16))] lg:max-w-none"
    >
      {/* soft gold glows floating behind, at different speeds */}
      <motion.span aria-hidden="true" style={{ y: glowA }} className="pointer-events-none absolute top-[8%] -left-[6%] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(217,183,126,0.45),transparent_70%)] blur-xl" />
      <motion.span aria-hidden="true" style={{ y: glowB }} className="pointer-events-none absolute -right-[4%] bottom-[10%] h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(168,121,53,0.3),transparent_70%)] blur-2xl" />

      {/* the video: portal reveal + blended edges */}
      <motion.div
        style={{ clipPath: clip, y: driftY }}
        className="absolute inset-0 overflow-hidden rounded-[26px] bg-[#EAD9BF] ring-1 ring-gold/25"
      >
        <motion.video
          ref={video}
          style={{ scale, rotate }}
          src={GIFT_VIDEO}
          poster={GIFT_POSTER}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="A The Palm Story gift box being opened to reveal handmade sweets"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* thin gold ring that opens with the portal, then fades */}
      <motion.span
        aria-hidden="true"
        style={{ scale: ringScale, opacity: ringO }}
        className="pointer-events-none absolute top-[46%] left-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold"
      />
    </div>
  )
}
