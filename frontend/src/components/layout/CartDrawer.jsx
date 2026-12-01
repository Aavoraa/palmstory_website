import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ShoppingBag } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatPrice, productImage } from '../../data/products'
import SmartImage from '../ui/SmartImage'
import QuantitySelector from '../ui/QuantitySelector'
import { EASE } from '../ui/Reveal'
import { useEffect } from 'react'
import { Trash2 } from 'lucide-react'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, subtotal, shipping, discount, promo, total, updateQty, removeFromCart } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!cartOpen) return
    const k = (e) => e.key === 'Escape' && setCartOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [cartOpen, setCartOpen])

  const go = (to) => {
    setCartOpen(false)
    navigate(to)
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div data-lenis-prevent className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-espresso/45 backdrop-blur-[2px]" onClick={() => setCartOpen(false)} />
          <motion.aside
            role="dialog"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <h2 className="font-serif text-2xl tracking-wide">Your Bag</h2>
              <button aria-label="Close bag" onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center hover:text-gold">
                <X size={20} strokeWidth={1.3} />
              </button>
            </div>
            <div className="hairline" />

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <ShoppingBag size={34} strokeWidth={1} className="text-gold" />
                <p className="font-serif text-2xl">Your bag is waiting to be filled.</p>
                <button onClick={() => go('/')} className="btn btn-primary">Explore the collection</button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
                  <AnimatePresence initial={false}>
                    {cart.map((l) => (
                      <motion.li key={l.key} layout exit={{ opacity: 0, x: 40 }} className="flex gap-3.5 rounded-md bg-peach p-3">
                        <button onClick={() => go(`/product/${l.slug}`)} className="shrink-0">
                          <SmartImage src={productImage(l.product)} alt={l.product.name} art={l.product.art} position={l.product.focus} label={false} className="h-20 w-20 rounded" />
                        </button>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <button onClick={() => go(`/product/${l.slug}`)} className="text-left font-serif text-[15px] leading-tight font-medium">{l.product.name}</button>
                            <button onClick={() => removeFromCart(l.key)} aria-label={`Remove ${l.product.name}`} className="h-6 shrink-0 text-cocoa-70 hover:text-cocoa">
                              <Trash2 size={14} strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="text-[11px] text-cocoa-70">{l.variant.label} · {l.packaging.name}</p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <QuantitySelector size="sm" value={l.qty} onChange={(q) => updateQty(l.key, q)} />
                            <p className="font-serif text-base font-semibold">{formatPrice(l.total)}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-gold/30 bg-cream px-6 py-5">
                  <dl className="space-y-1.5 text-[13px]">
                    <div className="flex justify-between"><dt className="text-cocoa-70">Bag subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
                    {discount > 0 && <div className="flex justify-between text-gold"><dt>Code {promo}</dt><dd>−{formatPrice(discount)}</dd></div>}
                    <div className="flex justify-between"><dt className="text-cocoa-70">Keepsake packaging</dt><dd className="text-gold">Included in item price</dd></div>
                    <div className="flex justify-between"><dt className="text-cocoa-70">Express shipping</dt><dd>{shipping ? formatPrice(shipping) : 'Free'}</dd></div>
                    <div className="flex items-baseline justify-between border-t border-beige pt-2.5"><dt className="font-serif text-base font-semibold">Total payable</dt><dd className="font-serif text-xl font-semibold">{formatPrice(total)}</dd></div>
                  </dl>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button onClick={() => go('/cart')} className="btn btn-outline">View Bag</button>
                    <button onClick={() => go('/checkout')} className="btn btn-primary">Checkout</button>
                  </div>
                  <Link to="/" onClick={() => setCartOpen(false)} className="mt-4 block text-center text-[10px] tracking-[0.2em] text-cocoa-70 uppercase hover:text-cocoa">
                    Continue shopping
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
