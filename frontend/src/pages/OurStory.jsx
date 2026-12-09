import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ShoppingBag, Gift } from 'lucide-react'
import SmartImage from '../components/ui/SmartImage'
import MagneticButton from '../components/ui/MagneticButton'
import { Reveal } from '../components/ui/Reveal'
import StoryChapters from '../components/story/StoryChapters'
import { EASE } from '../components/ui/Reveal'
import useDocumentTitle from '../hooks/useDocumentTitle'

/*
 * Our Story — told quietly, in one continuous scroll.
 *   Opener   the word "Palm", filled with the palm grove, is zoomed into
 *            until the photo surrounds you
 *   Chapters five pinned full-screen scenes (see components/story/StoryChapters.jsx)
 *   Finale   "Your table is waiting."
 */
export default function OurStory() {
  useDocumentTitle('Our Story', 'From the palm to your plate — the story of Karupatti and The Palm Story’s traditional sweets.')
  return (
    <>
      <Opener />
      <StoryChapters />
      <Finale />
    </>
  )
}

/* ───────── Opener: zoom through the word ───────── */
const OPENER_VIDEO = '/videos/our-story-palm.mp4'
const OPENER_POSTER = '/images/journey/step-1.webp?v=20261201'

function Opener() {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const wordScale = useTransform(p, [0, 0.55], [1, 9])
  const veilOpacity = useTransform(p, [0.4, 0.56], [1, 0]) // ivory layer with the word cut out
  const kickerO = useTransform(p, [0, 0.12], [1, 0])
  const videoScale = useTransform(p, [0.32, 1], [1.12, 1])
  const shadeO = useTransform(p, [0.5, 0.7], [0, 1])
  const lineO = useTransform(p, [0.62, 0.78], [0, 1])
  const lineY = useTransform(p, [0.62, 0.8], [24, 0])

  // play only while on screen (saves battery and data)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative h-[260vh] bg-ivory" aria-label="Our story">
      <div className="sticky top-0 grid h-screen place-items-center overflow-hidden">
        {/* the palm film plays behind everything */}
        <motion.div style={{ scale: videoScale }} className="absolute inset-0">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={OPENER_VIDEO}
            poster={OPENER_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <motion.div style={{ opacity: shadeO }} className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/10 to-espresso/25" />
        </motion.div>

        {/* ivory veil with "Palm" knocked out: black text + screen blend = see-through letters */}
        <motion.div style={{ opacity: veilOpacity }} className="pointer-events-none absolute inset-0 grid place-items-center bg-[#FFFDF9] mix-blend-screen">
          <motion.h1
            style={{ scale: wordScale }}
            className="pb-[0.08em] font-serif text-[32vw] leading-none font-semibold tracking-[-0.02em] text-black select-none lg:text-[24vw]"
          >
            Palm
          </motion.h1>
        </motion.div>

        <motion.p style={{ opacity: kickerO }} className="absolute top-[20%] text-[11px] font-medium tracking-[0.42em] text-gold uppercase">
          Our story begins with a
        </motion.p>
        <motion.p style={{ opacity: kickerO }} className="absolute bottom-[12%] flex flex-col items-center gap-3 text-[10px] tracking-[0.34em] text-cocoa-70 uppercase">
          Scroll to begin
          <motion.span className="block h-10 w-px origin-top bg-gold" animate={{ scaleY: [0, 1, 0], y: [0, 0, 20] }} transition={{ duration: 2, repeat: Infinity }} />
        </motion.p>

        {/* the first line lands on the film */}
        <motion.div style={{ opacity: lineO, y: lineY }} className="absolute inset-x-0 bottom-[14%] px-6 text-center text-ivory">
          <p className="mx-auto max-w-3xl font-serif text-3xl leading-snug drop-shadow sm:text-5xl">
            Every sweet has a beginning.
            <br />
            <span className="text-gold-soft italic">Ours begins at dawn, high in a palmyra palm.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}

/* ───────── Finale: the gift box settles in ───────── */
function Finale() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const y = useTransform(p, [0, 1], ['45%', '0%'])
  const scale = useTransform(p, [0, 1], [0.8, 1])
  const shadow = useTransform(p, [0.5, 1], [0, 1])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[linear-gradient(180deg,#FDF9F3,#FBF0E1)] pt-24 pb-24 text-center" aria-labelledby="finale-h">
      <Reveal>
        <p className="text-[11px] font-medium tracking-[0.34em] text-gold uppercase">The story continues with you</p>
      </Reveal>
      <motion.h2
        id="finale-h"
        initial="hide"
        whileInView="show"
        viewport={{ once: true }}
        className="mt-4 font-serif text-[2.5rem] leading-tight font-semibold text-espresso sm:text-6xl lg:text-[4.4rem]"
      >
        {['Your', 'table', 'is', 'waiting.'].map((w, k) => (
          <span key={w} className="inline-block overflow-hidden pr-[0.22em] pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${k === 3 ? 'text-cocoa italic' : ''}`}
              variants={{ hide: { y: '110%' }, show: { y: '0%' } }}
              transition={{ duration: 0.9, delay: k * 0.08, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </motion.h2>

      <div className="relative mx-auto mt-10 w-[86vw] max-w-[560px]">
        <motion.div style={{ y, scale }} className="relative">
          <SmartImage src="/images/brand/gift-box.webp?v=20261201" alt="The Palm Story keepsake box of sweets" art={{ kind: 'box', tone: 'beige' }} label={false} className="aspect-[4/3] rounded-[28px] shadow-[0_50px_90px_-50px_rgba(43,18,13,0.7)]" />
        </motion.div>
        <motion.div style={{ opacity: shadow }} className="mx-auto -mt-4 h-6 w-3/4 rounded-[50%] bg-espresso/25 blur-xl" />
      </div>

      <Reveal delay={0.2}>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <MagneticButton to="/" icon={ShoppingBag}>Shop the collection</MagneticButton>
          <MagneticButton to="/gifting" icon={Gift} variant="outline">Explore gifting</MagneticButton>
        </div>
      </Reveal>
    </section>
  )
}
