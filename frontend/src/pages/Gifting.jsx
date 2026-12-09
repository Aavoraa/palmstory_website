import { Gift, Briefcase } from 'lucide-react'
import MagneticButton from '../components/ui/MagneticButton'
import { Reveal } from '../components/ui/Reveal'
import { Unwrap, Occasions, Ritual } from '../components/gifting/GiftSections'
import useDocumentTitle from '../hooks/useDocumentTitle'

/*
 * Gifting — a quiet, scroll-led page (sections shared with Corporate Gifting).
 *   1. Unwrap     the keepsake box unwraps as you scroll
 *   2. Occasions  big words light up one at a time
 *   3. The ritual three steps joined by a line that draws itself
 *   4. Many gifts corporate & bulk invitation
 */
const OCCASIONS = [
  { title: 'Deepavali', text: 'Tins of jangiri, laddu and Mysore Pak for the festival of lights.', img: '/images/products/festive-celebration-box.webp?v=20261201' },
  { title: 'Pongal', text: 'Celebrate the harvest with palm jaggery sweets and cakes.', img: '/images/products/karupatti-halwa.webp?v=20261201' },
  { title: 'Weddings', text: 'Return gifts and keepsake boxes, finished in chocolate and gold.', img: '/images/products/signature-hamper.webp?v=20261201' },
  { title: 'Corporate', text: 'Elegant hampers for clients and teams, with your note on every box.', img: '/images/products/heritage-sweet-tin.webp?v=20261201' },
]

const STEPS = [
  ['01', 'Choose', 'Pick your sweets or cakes and choose a Premium or Custom gift box.'],
  ['02', 'Write', 'Add your message at checkout. We write it by hand on a gold-edged card.'],
  ['03', 'Seal & send', 'Each gift is wax-sealed, packed fresh and dispatched within 48 hours.'],
]

export default function Gifting() {
  useDocumentTitle('Gifting', 'Signature sweet tins and hampers from The Palm Story — for festivals, weddings and corporate gifting.')
  return (
    <>
      <Unwrap
        id="gift-h"
        Icon={Gift}
        eyebrow="The royal gifting suite"
        lines={[['Gift a Little', 'text-espresso'], ['Tradition.', 'italic text-cocoa']]}
        text="Thoughtfully crafted sweets in keepsake tins and wax-sealed boxes — for weddings, festivals and the people who matter."
        image="/images/brand/gift-box-sealed.webp?v=20261201"
        imageAlt="The Palm Story ivory gift box sealed with a gold wax seal"
      />
      <Occasions items={OCCASIONS} />
      <Ritual label="How your gift is made" eyebrow="The ritual" title={<>How your gift <span className="italic">is made</span></>} steps={STEPS} />
      <ManyGifts />
    </>
  )
}

/* ───────── 5. Many gifts ───────── */
function ManyGifts() {
  return (
    <section className="py-20 text-center sm:py-28" aria-label="Corporate and bulk gifting">
      <div className="container-site">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.32em] text-gold uppercase">Gifting for many?</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-serif text-[2.2rem] leading-tight font-semibold text-espresso sm:text-5xl lg:text-6xl">
            Weddings, festivals &amp; teams — <span className="italic text-cocoa">we’ll make every box personal.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] text-cocoa-70">Custom assortments, logo cards and scheduled deliveries across India.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <MagneticButton to="/contact?topic=bulk-sweets" icon={Briefcase}>Corporate gifting enquiry</MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
