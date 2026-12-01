import { Gift, Briefcase } from 'lucide-react'
import MagneticButton from '../components/ui/MagneticButton'
import { Reveal } from '../components/ui/Reveal'
import { Unwrap, RevealTag, Collection, Occasions, Ritual } from '../components/gifting/GiftSections'
import { productsIn, formatPrice, fromPrice, getProduct } from '../data/products'
import useDocumentTitle from '../hooks/useDocumentTitle'

/*
 * Gifting — a quiet, scroll-led page (sections shared with Corporate Gifting).
 *   1. Unwrap     the keepsake box unwraps as you scroll
 *   2. Collection the gifts glide sideways as you scroll down
 *   3. Occasions  big words light up one at a time
 *   4. The ritual three steps joined by a line that draws itself
 *   5. Many gifts corporate & bulk invitation
 */
const OCCASIONS = [
  { title: 'Deepavali', text: 'Tins of adhirasam, laddu and Mysore Pak for the festival of lights.', img: '/images/products/festive-celebration-box.jpg' },
  { title: 'Pongal', text: 'Celebrate the harvest with palm jaggery sweets and savories.', img: '/images/products/karupatti-halwa.jpg' },
  { title: 'Weddings', text: 'Return gifts and keepsake boxes, finished in chocolate and gold.', img: '/images/products/signature-hamper.jpg' },
  { title: 'Corporate', text: 'Elegant hampers for clients and teams, with your note on every box.', img: '/images/products/heritage-sweet-tin.jpg' },
]

const STEPS = [
  ['01', 'Choose', 'Pick a keepsake tin, a wax-sealed box or a hamper — or let us build one for you.'],
  ['02', 'Write', 'Add your message at checkout. We write it by hand on a gold-edged card.'],
  ['03', 'Seal & send', 'Each gift is wax-sealed, packed fresh and dispatched within 48 hours.'],
]

export default function Gifting() {
  useDocumentTitle('Gifting', 'Signature sweet tins and hampers from The Palm Story — for festivals, weddings and corporate gifting.')
  const hamper = getProduct('signature-hamper')
  return (
    <>
      <Unwrap
        id="gift-h"
        Icon={Gift}
        eyebrow="The royal gifting suite"
        lines={[['Gift a Little', 'text-espresso'], ['Tradition.', 'italic text-gold']]}
        text="Thoughtfully crafted sweets in keepsake tins and wax-sealed boxes — for weddings, festivals and the people who matter."
        image="/images/brand/gift-box-sealed.jpg"
        imageAlt="The Palm Story ivory gift box sealed with a gold wax seal"
        reveal={hamper && <RevealTag to={`/product/${hamper.slug}`} kicker="Festive centrepiece" title={hamper.name.replace('The ', '')} value={formatPrice(fromPrice(hamper))} />}
      />
      <Collection
        eyebrow="The collection"
        title={<>Tins, boxes <span className="italic">&amp; hampers</span></>}
        note="Each one packed by hand and finished in chocolate and gold."
        items={productsIn('gifting')}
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
            <MagneticButton to="/corporate-gifting" icon={Briefcase}>Corporate gifting</MagneticButton>
            <MagneticButton to="/shop" icon={Gift} variant="outline">Build your own box</MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
