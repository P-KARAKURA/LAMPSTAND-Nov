// Shrinks new gallery pictures so the site stays fast.
// Runs by itself before every `npm run build` (and can be run alone with `npm run gallery`).
// For each picture in src/assets/gallery/<folder>/:
//   - pictures wider or taller than 1600 px, or bigger than 600 KB, are resized and saved as .jpg
//   - file names are made web-safe: "My Painting 2.PNG" becomes "my-painting-2.jpg"
import { readdir, rename, stat, unlink, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('../src/assets/gallery/', import.meta.url).pathname
const MAX_SIDE = 1600
const MAX_BYTES = 600 * 1024
const IMAGE = /\.(jpe?g|png|webp|avif|tiff?|heic|heif)$/i

const slug = (name) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'image'

let changed = 0
for (const folder of await readdir(ROOT, { withFileTypes: true })) {
  if (!folder.isDirectory()) continue
  const dir = join(ROOT, folder.name)
  for (const file of await readdir(dir)) {
    if (!IMAGE.test(file)) continue
    const path = join(dir, file)
    const ext = extname(file)
    const base = slug(file.slice(0, -ext.length))
    const { size } = await stat(path)
    const meta = await sharp(path).metadata()
    const tooBig = size > MAX_BYTES || Math.max(meta.width || 0, meta.height || 0) > MAX_SIDE
    const isJpg = /^\.jpe?g$/i.test(ext)

    if (tooBig || !isJpg) {
      const out = join(dir, `${base}.jpg`)
      const data = await sharp(path)
        .rotate() // respect the phone's orientation
        .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
        .flatten({ background: '#ffffff' })
        .jpeg({ quality: 78, progressive: true, mozjpeg: true })
        .toBuffer()
      await writeFile(out, data)
      if (out !== path) await unlink(path)
      console.log(`gallery: ${folder.name}/${file} -> ${base}.jpg (${Math.round(data.length / 1024)} KB)`)
      changed++
    } else if (`${base}.jpg` !== file) {
      await rename(path, join(dir, `${base}.jpg`))
      console.log(`gallery: renamed ${folder.name}/${file} -> ${base}.jpg`)
      changed++
    }
  }
}
console.log(changed ? `gallery: ${changed} picture(s) prepared.` : 'gallery: all pictures are ready.')
