/**
 * THE PALM STORY — product catalogue
 * ------------------------------------------------------------
 * Edit names, prices, weights and copy here.
 * Photography: /public/images/products/<slug>.webp (main) and
 *   (optional) focus: 'x% y%' keeps the sweet centred when a frame crops it;
 *   <slug>-2.webp, <slug>-3.webp (gallery). Missing files fall back
 *   to an illustrated, labelled placeholder (art).
 */

export const CATEGORIES = [
  {
    slug: 'sweets',
    name: 'Sweets',
    title: 'The Artisanal Sweets Collection',
    kicker: 'Mysore pak · laddu · halwa · katli',
    tagline: 'Slow-cooked in bronze urulis with unrefined palm jaggery, pure ghee and heirloom recipes.',
    image: '/images/categories/sweets.webp?v=20261201',
    art: { kind: 'laddu', tone: 'beige' },
    cta: 'Discover sweets',
    subs: [
      ['halwa', 'Heritage Halwa'],
      ['pak', 'Royal Pak & Katli'],
      ['laddu', 'Artisanal Laddu'],
      ['classic', 'Village Classics'],
    ],
  },
  {
    slug: 'cakes',
    name: 'Cakes',
    title: 'Palm Jaggery Cakes',
    kicker: 'Oven-baked slow gastronomy',
    tagline: 'An assorted box of our palm jaggery cakes and brownies, with the deep caramel warmth of Karupatti.',
    image: '/images/categories/cakes.webp?v=20261201',
    art: { kind: 'cake', tone: 'ivory' },
    cta: 'Explore cakes',
  },
]

const W = {
  sweet: (p) => [
    { id: '250g', label: '250 g', note: 'Tasting tin', price: p },
    { id: '500g', label: '500 g', note: 'Family share', price: Math.round((p * 1.86) / 10) * 10 },
    { id: '1kg', label: '1 kg', note: 'Royal feast', price: Math.round((p * 3.55) / 10) * 10 },
  ],
  sweet2: (p) => [
    { id: '250g', label: '250 g', note: 'Tasting tin', price: p },
    { id: '500g', label: '500 g', note: 'Family share', price: Math.round((p * 1.86) / 10) * 10 },
  ],
  cake: (p) => [
    { id: '500g', label: '500 g', note: 'Tea loaf', price: p },
    { id: '1kg', label: '1 kg', note: 'Celebration', price: Math.round((p * 1.85) / 10) * 10 },
  ],
  savory: (p) => [
    { id: '200g', label: '200 g', note: 'Snack pack', price: p },
    { id: '400g', label: '400 g', note: 'Family pack', price: Math.round((p * 1.9) / 10) * 10 },
  ],
  single: (p, label = 'Gift box', note = '') => [{ id: 'std', label, note, price: p }],
}

/** Cake sizes and prices — shared by the Plum, Dark Chocolate Millet and Carrot cakes. */
const CAKE_PRICES = [
  { id: '250g', label: '250 g', note: 'Tasting', price: 399 },
  { id: '500g', label: '500 g', note: 'Tea loaf', price: 799 },
  { id: '1kg', label: '1 kg', note: 'Celebration', price: 1599 },
]

/** Presentation options shown on product pages (price is added per unit). */
export const PACKAGING = [
  { id: 'basic', name: 'Basic Box', note: 'Sturdy kraft box with The Palm Story seal', price: 0, tag: 'Included' },
  { id: 'premium', name: 'Premium Box', note: 'Rigid ivory gift box with gold foil, ribbon and note card', price: 120 },
  { id: 'custom', name: 'Custom Box', note: 'Your colours, name or logo and a personal message — we confirm the design with you', price: 250 },
]
// carts saved before the rename still resolve to the matching box
const PACK_ALIASES = { tin: 'basic', box: 'premium', basket: 'custom' }

export const PRODUCTS = [
  // ─────────── SWEETS (Karupatti) ───────────
  {
    slug: 'karupatti-jangiri',
    name: 'Karupatti Jangiri',
    category: 'sweets',
    sub: 'classic',
    kicker: 'Hand-piped flowers',
    short: 'Urad dal jangiri piped into flowers, fried and soaked in palm jaggery syrup.',
    description:
      'Urad dal batter is piped by hand into flower shapes, fried until crisp and soaked in warm Karupatti syrup for a soft, juicy bite.',
    ingredients: ['Urad dal', 'Karupatti (palm jaggery)', 'Ghee', 'Cardamom'],
    variants: W.sweet2(420),
    art: { kind: 'mittai', tone: 'beige' },
  },
  {
    slug: 'karupatti-mysore-pak',
    name: 'Karupatti Mysore Pak',
    category: 'sweets',
    sub: 'pak',
    kicker: '100% palmyra jaggery',
    short: 'Melt-in-mouth golden fudge made with palm jaggery, roasted gram flour and ghee, finished with pistachio.',
    description:
      'The classic, reimagined with Karupatti. Gram flour is roasted until fragrant, then cooked with palm jaggery and generous ghee to a delicate, porous crumb that dissolves on the tongue. Finished with slivered pistachio.',
    ingredients: ['Bengal gram flour', 'Karupatti (palm jaggery)', 'Ghee', 'Pistachio', 'Cardamom'],
    variants: W.sweet(580),
    badge: 'Bestseller',
    featured: true,
    art: { kind: 'barfi', tone: 'beige' },
  },
  {
    slug: 'karupatti-laddu',
    focus: '45% 55%', // object-position for cropped frames
    name: 'Karupatti Laddu',
    category: 'sweets',
    sub: 'laddu',
    kicker: 'Ghee roasted',
    short: 'Roasted gram flour, ghee and Karupatti, rolled by hand with cashew and cardamom.',
    description:
      'Our signature laddu. Gram flour is slow-roasted in ghee until nutty and golden, then bound with melted Karupatti for a deep caramel sweetness. Finished with cardamom and cashew.',
    ingredients: ['Bengal gram flour', 'Karupatti (palm jaggery)', 'Ghee', 'Cashew', 'Cardamom'],
    variants: W.sweet(520),
    badge: 'Signature',
    featured: true,
    art: { kind: 'laddu', tone: 'ivory', palette: 'amber' },
  },
  {
    slug: 'karupatti-halwa',
    focus: '50% 60%', // object-position for cropped frames
    name: 'Karupatti Halwa',
    category: 'sweets',
    sub: 'halwa',
    kicker: 'Heirloom slow cook',
    short: 'Wheat milk slow-simmered with deep, smoky palm jaggery and ghee, crowned with cashews.',
    description:
      'Wheat milk is stirred for hours over a gentle flame with Karupatti and ghee until it turns glossy, deep and almost translucent — a Tirunelveli-style halwa with the warmth of palm jaggery.',
    ingredients: ['Wheat', 'Karupatti (palm jaggery)', 'Ghee', 'Cashew', 'Cardamom'],
    variants: W.sweet(640),
    badge: 'Bestseller',
    featured: true,
    art: { kind: 'halwa', tone: 'beige' },
  },
  {
    slug: 'karupatti-kaju-katli',
    name: 'Karupatti Kaju Katli',
    category: 'sweets',
    sub: 'pak',
    kicker: 'Cashew & palm jaggery',
    short: 'Smooth cashew katli sweetened with Karupatti, cut into classic diamonds.',
    description:
      'Cashews are soaked and ground fine, then cooked with Karupatti and a little ghee into a smooth, silky dough that is rolled thin and cut into diamonds.',
    ingredients: ['Cashew', 'Karupatti (palm jaggery)', 'Ghee', 'Cardamom'],
    variants: W.sweet(720),
    featured: true,
    art: { kind: 'barfi', tone: 'ivory' },
  },
  {
    slug: 'karupatti-kaju-pista-roll',
    name: 'Karupatti Kaju Pista Roll',
    category: 'sweets',
    sub: 'pak',
    kicker: 'Cashew & pistachio',
    short: 'Cashew and Karupatti dough rolled around a pistachio centre and sliced.',
    description:
      'A layer of cashew and Karupatti dough wrapped around a bright pistachio filling, rolled by hand and sliced into neat rounds.',
    ingredients: ['Cashew', 'Pistachio', 'Karupatti (palm jaggery)', 'Ghee', 'Cardamom'],
    variants: W.sweet2(780),
    art: { kind: 'barfi', tone: 'beige' },
  },
  {
    slug: 'karupatti-kova',
    name: 'Karupatti Kova',
    category: 'sweets',
    sub: 'classic',
    kicker: 'Slow-reduced milk',
    short: 'Milk slow-reduced into soft kova and sweetened with Karupatti.',
    description:
      'Fresh milk is stirred for hours over a low flame until it reduces into soft, grainy kova, then sweetened with Karupatti for a gentle caramel note.',
    ingredients: ['Milk', 'Karupatti (palm jaggery)', 'Ghee', 'Cardamom'],
    variants: W.sweet2(540),
    art: { kind: 'halwa', tone: 'ivory' },
  },
  {
    slug: 'karupatti-jalebi',
    name: 'Karupatti Jalebi',
    category: 'sweets',
    sub: 'classic',
    kicker: 'Crisp spirals',
    short: 'Crisp jalebi spirals dipped in Karupatti syrup.',
    description:
      'Lightly fermented batter is swirled into spirals, fried until crisp and dipped in Karupatti syrup — crunchy outside, syrupy within.',
    ingredients: ['Wheat flour', 'Karupatti (palm jaggery)', 'Ghee', 'Cardamom'],
    variants: W.sweet2(400),
    art: { kind: 'mittai', tone: 'ivory' },
  },

  // ─────────── CAKES ───────────
  {
    slug: 'karupatti-plum-cake',
    name: 'Palm Jaggery Plum Cake',
    category: 'cakes',
    kicker: 'Seasonal bake',
    short: 'Festive fruit cake with spiced palm jaggery caramel.',
    description:
      'Dried fruits steeped in spiced Karupatti syrup, folded into a buttery batter and baked low and slow. Dense, moist and fragrant with nutmeg and clove.',
    ingredients: ['Wheat flour', 'Karupatti (palm jaggery)', 'Butter', 'Eggs', 'Dried fruits', 'Spices'],
    variants: CAKE_PRICES,
    badge: 'Seasonal',
    featured: true,
    art: { kind: 'cake', tone: 'beige', palette: 'plum' },
  },
  {
    slug: 'palm-jaggery-dark-chocolate-millet-cake',
    name: 'Palm Jaggery Dark Chocolate Millet Cake',
    category: 'cakes',
    kicker: 'Millet & dark chocolate',
    short: 'Rich dark chocolate millet cake sweetened with palm jaggery.',
    description: 'Millet flour and dark chocolate come together with palm jaggery in a rich, moist cake with a deep cocoa finish.',
    ingredients: ['Millet flour', 'Dark chocolate', 'Karupatti (palm jaggery)', 'Butter'],
    variants: CAKE_PRICES,
    badge: 'Seasonal',
    art: { kind: 'cake', tone: 'ivory', palette: 'date' },
  },
  {
    slug: 'palm-jaggery-carrot-cake',
    name: 'Palm Jaggery Carrot Cake',
    category: 'cakes',
    kicker: 'Spiced bake',
    short: 'Moist carrot cake with warm spice and palm jaggery.',
    description: 'Freshly grated carrots, toasted nuts and a hint of cinnamon, sweetened with palm jaggery and baked into a soft, moist cake.',
    ingredients: ['Wheat flour', 'Carrot', 'Karupatti (palm jaggery)', 'Walnuts', 'Butter', 'Cinnamon'],
    variants: CAKE_PRICES,
    badge: 'Seasonal',
    art: { kind: 'cake', tone: 'ivory' },
  },
  {
    slug: 'assorted-cakes',
    name: 'Assorted Cakes',
    category: 'cakes',
    kicker: 'A little of everything',
    short: 'Six of our palm jaggery bakes in one box.',
    // listed on the product card and the product page as "What's inside"
    contains: [
      'Palm Jaggery Plum Cake',
      'Palm Jaggery Carrot Cake',
      'Palm Jaggery Millet Cake',
      'Palm Jaggery Dark Chocolate Millet Cake',
      'Palm Jaggery Jackfruit Cake',
      'Palm Jaggery Brownies',
    ],
    description: 'Slices of each of our palm jaggery cakes and brownies in one box, so you can try a little of everything. Every cake is sweetened with Karupatti and baked low and slow.',
    ingredients: ['Wheat flour', 'Millet flour', 'Karupatti (palm jaggery)', 'Butter', 'Eggs', 'Dried fruits', 'Carrot', 'Jackfruit', 'Dark chocolate', 'Nuts', 'Spices'],
    variants: W.single(999, '600 g', '6 varieties'),
    badge: 'Seasonal',
    featured: true,
    art: { kind: 'cake', tone: 'beige', palette: 'date' },
  },

]

/** Sensory notes shown on product pages, by category. */
export const SENSORY = {
  sweets: [
    ['Aroma & Bouquet', 'Deep roasted palm caramel, warm ghee and a whisper of cardamom.', ['Toasted molasses', 'Warm ghee']],
    ['Texture', 'Slow cooking gives each sweet its signature crumb — porous, fudgy or glossy.', ['Hand finished', 'Melt-in-mouth']],
    ['Taste & Finish', 'Rounded, earthy sweetness that is never sharp, with a lingering caramel finish.', ['Earthy caramel', 'Balanced']],
  ],
  cakes: [
    ['Aroma', 'Warm spice, toasted butter and palm jaggery caramel straight from the oven.', ['Baking spice', 'Caramel']],
    ['Crumb', 'Dense and moist, with fruit and nuts in every slice.', ['Moist', 'Tender']],
    ['Finish', 'A gentle, molasses-like sweetness that pairs with filter coffee.', ['Tea-time', 'Rich']],
  ],
}

// ─────────── helpers ───────────
export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug)
export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug)
export const productsIn = (category) => PRODUCTS.filter((p) => p.category === category)
export const featuredProducts = () => PRODUCTS.filter((p) => p.featured)
export const productImage = (p, n = 1) => `/images/products/${p.slug}${n > 1 ? `-${n}` : ''}.webp?v=20261201`
export const fromPrice = (p) => Math.min(...p.variants.map((v) => v.price))
export const getPackaging = (id) => PACKAGING.find((x) => x.id === (PACK_ALIASES[id] || id)) || PACKAGING[0]

export const formatPrice = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

export function searchProducts(q) {
  const s = q.trim().toLowerCase()
  if (!s) return []
  return PRODUCTS.filter((p) =>
    [p.name, p.short, p.category, p.kicker, ...(p.ingredients || [])].join(' ').toLowerCase().includes(s),
  )
}
