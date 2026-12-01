import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../ui/ProductCard'
import { PRODUCTS } from '../../data/products'

/**
 * The full menu on the homepage, in two sections: cakes first, then sweets.
 * Within a section: seasonal items first, then the Signature item (Laddu), then best sellers, then the rest in catalogue order.
 */
const RANK = { Seasonal: 0, Signature: 1, Bestseller: 2 }
const rank = (p) => RANK[p.badge] ?? 3
const sorted = (list) => [...list].sort((a, b) => rank(a) - rank(b)) // stable: keeps catalogue order within each group

const SECTIONS = [
  // each heading already says "Palm Jaggery" / "Karupatti", so the cards drop that word from the names
  { key: 'cakes', title: 'Palm Jaggery Cakes', items: sorted(PRODUCTS.filter((p) => p.category === 'cakes')), trim: /^Palm Jaggery /i },
  { key: 'sweets', title: 'Karupatti Sweets', items: sorted(PRODUCTS.filter((p) => p.category !== 'cakes')), trim: /^Karupatti /i },
].filter((s) => s.items.length)

export default function FeaturedCarousel({
  eyebrow = 'Royal pantry reserves',
  title = 'A Collection of Sweet Moments',
  text = 'Thoughtfully crafted treats that bring tradition and taste together.',
  className = '',
}) {
  return (
    <section className={`py-20 lg:py-16 ${className}`}>
      <div className="container-site">
        <SectionHeading align="left" eyebrow={eyebrow} title={title} text={text} />

        {SECTIONS.map((s, n) => (
          <div key={s.key} className={n === 0 ? 'mt-10' : 'mt-14'}>
            <div className="flex items-baseline justify-between gap-4 border-b border-gold/25 pb-3">
              <h3 className="font-serif text-[1.6rem] leading-tight font-semibold text-espresso sm:text-3xl">{s.title}</h3>
              <span className="shrink-0 text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                {s.items.length} {s.items.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {s.items.map((p, i) => (
                <motion.li
                  key={p.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductCard product={p} title={s.trim ? p.name.replace(s.trim, '') : undefined} />
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
