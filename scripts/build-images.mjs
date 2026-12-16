// Makes the responsive AVIF copies of every site photo, and the manifest <Photo> reads.
// Run `npm run images` after adding or replacing a .webp in the folders below.
// Needs ImageMagick 7 with AVIF support. The .webp files stay as the fallback.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOTS = ['products', 'services', 'media']
const WIDTHS = [480, 800, 1200, 1600]
const OUT = 'public/avif'
const MANIFEST = 'src/data/image-manifest.json'

const files = ROOTS.flatMap((root) =>
  fs.readdirSync(`public/${root}`, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.webp$/.test(entry.name) && !/-(480|800)\.webp$/.test(entry.name))
    .map((entry) => path.posix.join(entry.parentPath, entry.name)),
).sort()

const manifest = {}
const keep = new Set()
let bytes = 0
for (const file of files) {
  const [w, h, tone] = execFileSync('magick', [file, '-format', '%w %h ', '-write', 'info:', '-resize', '1x1!', '-alpha', 'off', '-depth', '8', '-format', '#%[hex:u.p{0,0}]', 'info:'])
    .toString().trim().split(/\s+/)
  const key = file.replace(/^public/, '')
  // The panorama strip is a texture: one large and one small copy, not a photo set.
  const targets = key.endsWith('/strip.webp') ? [2048, 4096] : [...new Set([...WIDTHS.filter((t) => t < Number(w)), Math.min(Number(w), 1600)])]
  for (const target of targets) {
    const out = `${OUT}${key.replace(/\.webp$/, '')}-${target}.avif`
    keep.add(out)
    if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(file).mtimeMs) {
      fs.mkdirSync(path.dirname(out), { recursive: true })
      execFileSync('magick', [file, '-resize', `${target}x`, '-quality', key.includes('/software/') ? '68' : '54', out])
    }
    bytes += fs.statSync(out).size
  }
  manifest[key] = { w: Number(w), h: Number(h), tone: tone.slice(0, 7).toLowerCase(), avif: targets }
}
for (const entry of fs.readdirSync(OUT, { recursive: true, withFileTypes: true })) {
  const file = path.posix.join(entry.parentPath, entry.name)
  if (entry.isFile() && !keep.has(file)) fs.rmSync(file)
}
fs.writeFileSync(MANIFEST, `{\n${Object.entries(manifest).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`)
console.log(`${files.length} photos, ${keep.size} AVIF files, ${(bytes / 1e6).toFixed(1)} MB`)
