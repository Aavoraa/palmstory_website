// Cuts the Santa hat out of the supplied logo (white background) and measures the arch,
// so the hat can be placed on the original logo files at the same spot.
// usage: node cut-hat.cjs <logo.jpg> <outDir>
const sharp = require('sharp')
const fs = require('fs')
const [src, out] = process.argv.slice(2)

;(async () => {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]

  // 1) background = near-white pixels connected to the image border (flood fill)
  const bg = new Uint8Array(W * H)
  const isWhite = (i) => { const [r, g, b] = px(i); return Math.min(r, g, b) >= 244 }
  const stack = []
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x)
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1)
  while (stack.length) {
    const i = stack.pop()
    if (bg[i] || !isWhite(i)) continue
    bg[i] = 1
    const x = i % W, y = (i / W) | 0
    if (x > 0) stack.push(i - 1)
    if (x < W - 1) stack.push(i + 1)
    if (y > 0) stack.push(i - W)
    if (y < H - 1) stack.push(i + W)
  }

  // 2) red of the hat → its bounding box, grown to take in the white fur and pompom
  let rx0 = W, ry0 = H, rx1 = 0, ry1 = 0
  for (let i = 0; i < W * H; i++) {
    const [r, g, b] = px(i)
    if (r > 110 && g < r * 0.33 && b < r * 0.38) {
      const x = i % W, y = (i / W) | 0
      rx0 = Math.min(rx0, x); rx1 = Math.max(rx1, x); ry0 = Math.min(ry0, y); ry1 = Math.max(ry1, y)
    }
  }
  const rw = rx1 - rx0, rh = ry1 - ry0
  const hx0 = Math.max(0, Math.round(rx0 - rw * 0.25)), hx1 = Math.min(W - 1, Math.round(rx1 + rw * 0.25))
  const hy0 = Math.max(0, Math.round(ry0 - rh * 0.2)), hy1 = Math.min(H - 1, Math.round(ry1 + rh * 1.3))

  // 3) hat pixels inside that box: red, or white/grey fur (low saturation, light) — not the brown arch
  const isHat = (i) => {
    if (bg[i]) return false
    const [r, g, b] = px(i)
    const red = r > 70 && g < r * 0.42 && b < r * 0.5 && !(g > r * 0.3 && b < g * 0.5 && r < 140) // exclude brown
    const fur = Math.max(r, g, b) - Math.min(r, g, b) < 34 && Math.min(r, g, b) > 120
    return red || fur
  }
  const hw = hx1 - hx0 + 1, hh = hy1 - hy0 + 1
  const hat = Buffer.alloc(hw * hh * 4)
  for (let y = 0; y < hh; y++)
    for (let x = 0; x < hw; x++) {
      const i = (hy0 + y) * W + (hx0 + x)
      const o = (y * hw + x) * 4
      const [r, g, b] = px(i)
      hat[o] = r; hat[o + 1] = g; hat[o + 2] = b
      hat[o + 3] = isHat(i) ? 255 : 0
    }
  // keep only the hat itself: the largest connected shape (drops stray arch edge pixels)
  {
    const lab = new Int32Array(hw * hh).fill(-1)
    let best = -1, bestSize = 0, n = 0
    for (let k = 0; k < hw * hh; k++) {
      if (hat[k * 4 + 3] === 0 || lab[k] !== -1) continue
      const q = [k]; lab[k] = n; let size = 0
      while (q.length) {
        const c = q.pop(); size++
        const x = c % hw, y = (c / hw) | 0
        for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1], [x - 1, y - 1], [x + 1, y + 1], [x - 1, y + 1], [x + 1, y - 1]]) {
          if (nx < 0 || ny < 0 || nx >= hw || ny >= hh) continue
          const j = ny * hw + nx
          if (hat[j * 4 + 3] && lab[j] === -1) { lab[j] = n; q.push(j) }
        }
      }
      if (size > bestSize) { bestSize = size; best = n }
      n++
    }
    for (let k = 0; k < hw * hh; k++) if (lab[k] !== best) hat[k * 4 + 3] = 0
  }
  // soften the cut edge a touch
  const alpha = await sharp(hat, { raw: { width: hw, height: hh, channels: 4 } }).extractChannel(3).blur(0.7).raw().toBuffer()
  for (let k = 0; k < hw * hh; k++) hat[k * 4 + 3] = alpha[k]
  await sharp(hat, { raw: { width: hw, height: hh, channels: 4 } }).trim({ threshold: 1 }).png().toFile(`${out}/hat.png`)
  const trimmed = await sharp(`${out}/hat.png`).metadata()
  const tinfo = await sharp(hat, { raw: { width: hw, height: hh, channels: 4 } }).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true })

  // 4) the arch (everything that is not background, not hat, above the wording)
  const textTop = (() => { // first row below the arch that is fully background for a stretch
    for (let y = ry1; y < H; y++) {
      let any = false
      for (let x = 0; x < W; x++) if (!bg[y * W + x]) { any = true; break }
      if (!any) return y
    }
    return H
  })()
  let dx0 = W, dy0 = H, dx1 = 0, dy1 = 0
  for (let y = 0; y < textTop; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x
      if (bg[i]) continue
      if (x >= hx0 && x <= hx1 && y >= hy0 && y <= hy1 && isHat(i)) continue
      dx0 = Math.min(dx0, x); dx1 = Math.max(dx1, x); dy0 = Math.min(dy0, y); dy1 = Math.max(dy1, y)
    }

  const geo = {
    image: [W, H],
    arch: { x0: dx0, y0: dy0, x1: dx1, y1: dy1 },
    hat: { x: hx0 + (tinfo.info.trimOffsetLeft ? -tinfo.info.trimOffsetLeft : 0), y: hy0 + (tinfo.info.trimOffsetTop ? -tinfo.info.trimOffsetTop : 0), w: trimmed.width, h: trimmed.height },
  }
  fs.writeFileSync(`${out}/hat.json`, JSON.stringify(geo, null, 2))
  console.log(JSON.stringify(geo))
})()
