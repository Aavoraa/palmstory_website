// Places the cut-out Santa hat (hat.png) on each original logo file, at the same spot
// relative to the arch as in the supplied logo, and rebuilds the favicon.
// usage: node place-hat.cjs <supplied-logo.jpg> <hatDir> <originalsDir> <outDir>
const sharp = require('sharp')
const fs = require('fs')
const [refPath, hatDir, inDir, outDir] = process.argv.slice(2)

// where to look for the arch in each file (the rest is wording)
const JOBS = [
  { file: 'mark.png' },
  { file: 'emblem.png' },
  { file: 'mark-light.png' },
  { file: 'logo-header.png', region: (w, h) => ({ x0: 0, x1: Math.round(w * 0.33), y0: 0, y1: h }) },
  { file: 'logo-gold.png', region: (w, h) => ({ x0: 0, x1: w, y0: 0, y1: Math.round(h * 0.7) }) },
]

/** left/right edge of the arch over its bottom band, and its bottom row */
function archBand(isInk, x0, x1, y0, y1, bandFrac, bandRows) {
  let bottom = -1, top = -1
  for (let y = y1 - 1; y >= y0 && bottom < 0; y--) for (let x = x0; x < x1; x++) if (isInk(x, y)) { bottom = y; break }
  for (let y = y0; y < y1 && top < 0; y++) for (let x = x0; x < x1; x++) if (isInk(x, y)) { top = y; break }
  const rows = bandRows ?? Math.round((bottom - top) * bandFrac)
  let L = Infinity, R = -Infinity
  for (let y = bottom - rows; y <= bottom; y++)
    for (let x = x0; x < x1; x++) if (isInk(x, y)) { L = Math.min(L, x); R = Math.max(R, x) }
  return { L, R, bottom, top }
}

;(async () => {
  const geo = JSON.parse(fs.readFileSync(`${hatDir}/hat.json`, 'utf8'))
  // supplied logo: measure the arch's bottom band (white background = no ink)
  const ref = await sharp(refPath).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const RW = ref.info.width
  const refInk = (x, y) => { const i = (y * RW + x) * 3; return Math.min(ref.data[i], ref.data[i + 1], ref.data[i + 2]) < 200 }
  // arch spans geo.arch.x0..x1; its bottom is geo.arch.y1; band = bottom 134 rows (below the hat)
  const refBand = archBand(refInk, geo.arch.x0 - 5, geo.arch.x1 + 5, geo.arch.y0 + 60, geo.arch.y1 + 3, 0, 134)
  const refW = refBand.R - refBand.L
  console.log('reference arch band', refBand)

  const hatBuf = fs.readFileSync(`${hatDir}/hat.png`)
  for (const { file, region } of JOBS) {
    const img = sharp(`${inDir}/${file}`).ensureAlpha()
    const { data, info } = await img.clone().raw().toBuffer({ resolveWithObject: true })
    const { width: W, height: H } = info
    const r = region ? region(W, H) : { x0: 0, x1: W, y0: 0, y1: H }
    const ink = (x, y) => data[(y * W + x) * 4 + 3] > 90
    // same band height relative to arch size as in the reference
    const first = archBand(ink, r.x0, r.x1, r.y0, r.y1, 0.35)
    const k0 = (first.R - first.L) / refW
    const band = archBand(ink, r.x0, r.x1, r.y0, r.y1, 0, Math.round(134 * k0))
    const k = (band.R - band.L) / refW

    const hw = Math.round(geo.hat.w * k), hh = Math.round(geo.hat.h * k)
    let hx = Math.round(band.L + (geo.hat.x - refBand.L) * k)
    let hy = Math.round(band.bottom - (refBand.bottom - geo.hat.y) * k)
    const padTop = Math.max(0, -hy), padRight = Math.max(0, hx + hw - W)
    const hat = await sharp(hatBuf).resize(hw, hh).png().toBuffer()
    await sharp(`${inDir}/${file}`)
      .ensureAlpha()
      .extend({ top: padTop, right: padRight, bottom: 0, left: 0, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .composite([{ input: hat, left: hx, top: hy + padTop }])
      .png({ compressionLevel: 9 })
      .toFile(`${outDir}/${file}`)
    const o = await sharp(`${outDir}/${file}`).metadata()
    console.log(file, `${W}x${H} -> ${o.width}x${o.height}`, 'scale', k.toFixed(3))
  }
  await sharp(`${outDir}/mark.png`).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${outDir}/favicon.png`)
  console.log('favicon.png 64x64')
})()
