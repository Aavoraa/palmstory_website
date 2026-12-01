import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import SmartImage from './SmartImage'
import { useStore } from '../../context/StoreContext'
import { formatPrice, productImage } from '../../data/products'
import { WhatsApp } from './Icons'
import { whatsappBulkLink } from '../../lib/orderLinks'

const BADGE_STYLES = [
  'bg-espresso/85 text-ivory',
  'bg-gold text-white',
  'bg-ivory/90 text-cocoa',
]

/** Premium product card: photo, badge, wishlist, kicker, quantity chips, price and add-to-bag. */
// title: optional shorter name to show on the card (e.g. without a prefix the section heading already says);
// the full product name is still used for links, alt text and messages.
export default function ProductCard({ product, compact = false, title }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [variantId, setVariantId] = useState(product.variants[0].id)
  const variant = product.variants.find((v) => v.id === variantId)
  const saved = isWishlisted(product.slug)
  const url = `/product/${product.slug}`
  const badgeStyle = BADGE_STYLES[product.slug.length % BADGE_STYLES.length]

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgba(43,18,13,0.45)]">
      <div className="relative">
        <Link to={url} aria-label={`View ${product.name}`} className="block overflow-hidden">
          <SmartImage
            src={productImage(product)}
            alt={product.name}
            art={product.art}
            position={product.focus}
            className="aspect-[4/3] w-full"
            imgClassName="transition-transform duration-[1200ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
          />
        </Link>
        {product.badge && <span className={`chip absolute top-3 left-3 ${badgeStyle}`}>{product.badge}</span>}
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-cocoa shadow-sm transition-colors hover:bg-cocoa hover:text-ivory"
        >
          <motion.span key={String(saved)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }}>
            <Heart size={14} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
          </motion.span>
        </button>
      </div>

      {/* body: text is shown in full; the sizes/price row and the buttons are pinned to the bottom so they line up across a row of cards */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[9.5px] font-semibold tracking-[0.18em] text-gold uppercase">{product.kicker || product.category}</p>
        <h3 className="mt-1.5 min-h-[2.6em] font-serif text-[1.08rem] leading-[1.3] font-medium text-espresso">
          <Link to={url} className="hover:text-cocoa">{title || product.name}</Link>
        </h3>
        {!compact && <p className="mt-1 min-h-[3.1em] text-[12.5px] leading-[1.55] text-cocoa-70">{product.short}</p>}

        {/* sizes, with the price for the chosen size right beside them */}
        <div className="mt-auto flex min-h-[26px] flex-wrap items-center gap-x-3.5 gap-y-2 pt-3 pb-3">
          {product.variants.length > 1 ? (
            <div className="flex gap-1" role="radiogroup" aria-label="Net quantity">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={v.id === variantId}
                  onClick={() => setVariantId(v.id)}
                  className={`rounded-full border px-2.5 py-[3px] text-[10.5px] font-medium transition-colors ${
                    v.id === variantId ? 'border-cocoa bg-cocoa text-ivory' : 'border-beige text-cocoa-70 hover:border-cocoa/50'
                  }`}
                >
                  {v.label.replace(' ', '')}
                </button>
              ))}
            </div>
          ) : (
            // single size: same pill as the selected size chip on other cards
            <span className="rounded-full border border-cocoa bg-cocoa px-2.5 py-[3px] text-[10.5px] font-medium text-ivory">
              {variant.label.replace(' ', '')}{variant.note ? ` · ${variant.note}` : ''}
            </span>
          )}
          {/* price at the right end of the sizes row: ₹ and numbers in one style — bold serif, kept level (lining figures) */}
          <p className="ml-auto font-serif text-[1.6rem] leading-none font-bold tracking-[-0.01em] text-cocoa [font-variant-numeric:lining-nums]" aria-live="polite">
            {formatPrice(variant.price)}
          </p>
        </div>

        {/* bulk order on WhatsApp + add to bag: two matching buttons (they stack on very narrow cards) */}
        <div className="border-t border-beige pt-3">
          <div className="flex flex-wrap gap-2">
            <a
              href={whatsappBulkLink(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Bulk order ${product.name} on WhatsApp`}
              className="btn btn-primary min-w-[120px] flex-1 !gap-1.5 !px-3 !py-2 !text-[10px]"
            >
              <WhatsApp width={13} height={13} /> Bulk order
            </a>
            <button
              type="button"
              onClick={() => addToCart(product.slug, variantId, 1, { open: false })}
              aria-label={`Add ${product.name} to bag`}
              className="btn btn-primary min-w-[120px] flex-1 !gap-1.5 !px-3 !py-2 !text-[10px]"
            >
              <ShoppingBag size={12} strokeWidth={1.8} /> Add to bag
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
