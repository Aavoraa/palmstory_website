// Cuts the photo side out of each Our Story design screen (design/references/story/chapter-N.webp)
// so the site can set real, animated text beside it. Prints the background colour at the
// photo's inner edge — use it as the scene background so the fade is seamless.
// Output: public/images/story/scene-N.webp. Run from frontend/: node scripts/prepare-story.mjs
import sharp from 'sharp'

// photo area per chapter (1672×941 design coordinates) and which side the text sits on
const CROPS = {
  1: { left: 950, width: 722, inner: 'left' }, // climber + palms (text was on the left)
  2: { left: 0, width: 1040, inner: 'right' }, // simmering pot
  3: { left: 0, width: 1040, inner: 'right' }, // sweets on banana leaf
  4: { left: 790, width: 881, inner: 'left' }, // ghee pour
  5: { left: 0, width: 900, inner: 'right' }, // gift box
}

for (const [n, c] of Object.entries(CROPS)) {
  const src = `../design/references/story/chapter-${n}.webp`
  const img = sharp(src).extract({ left: c.left, top: 0, width: c.width, height: 941 })
  await img.clone().webp({ quality: 86 }).toFile(`public/images/story/scene-${n}.webp`)
  // average colour of a thin strip at the inner edge (mid height)
  const strip = await sharp(src)
    .extract({ left: c.inner === 'left' ? Math.max(0, c.left - 40) : c.left + c.width - 1, top: 300, width: c.inner === 'left' ? 40 : 40, height: 340 })
    .stats()
  const hex = '#' + strip.channels.slice(0, 3).map((ch) => Math.round(ch.mean).toString(16).padStart(2, '0')).join('')
  console.log(`scene ${n}: edge ${hex}`)
}
