/*
 * OPTIMISE IMAGES
 * ---------------
 * Makes small WebP copies of the photos in public/images so the website
 * loads quickly. Run it after adding or replacing photos:
 *
 *     npm run images
 *
 * For every JPG or PNG in public/images (except tiny files), it writes
 * WebP copies at several widths to public/optimized/, keeping the same
 * folders and names, for example
 *     public/images/gallery/2025/dsc00177.jpg
 *  -> public/optimized/images/gallery/2025/dsc00177-480.webp, -800.webp, -1200.webp
 *
 * It also writes src/data/imageManifest.json, which lists the widths made
 * for each photo, so the website knows which copies exist. A photo that has no copies yet is simply shown as the
 * original file, so forgetting to run this never breaks the website.
 *
 * The originals are never changed. Copies that are already up to date are
 * skipped, so running it again is quick. Copies of photos that have been
 * deleted are removed.
 */
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')
const sourceDir = join(publicDir, 'images')
const outputDir = join(publicDir, 'optimized')
const manifestPath = join(root, 'src', 'data', 'imageManifest.json')

// Widths of the copies. Copies are never wider than the original.
const widths = [480, 800, 1200]
// Folders that also get a larger copy (the full-width homepage image).
const largeFolders = { 'images/home/': [1600] }
// Files smaller than this are already light enough and are left alone.
const minimumBytes = 60 * 1024
const quality = 78

const toWebPath = (file) => relative(publicDir, file).split(sep).join('/')

async function listImages(folder) {
  const entries = await readdir(folder, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const path = join(folder, entry.name)
      if (entry.isDirectory()) return listImages(path)
      return /\.(jpe?g|png)$/i.test(entry.name) ? [path] : []
    }),
  )
  return files.flat()
}

async function isUpToDate(target, sourceTime) {
  try {
    return (await stat(target)).mtimeMs >= sourceTime
  } catch {
    return false
  }
}

async function optimise(file) {
  const info = await stat(file)
  if (info.size < minimumBytes) return null

  const webPath = toWebPath(file)
  // .rotate() applies the photo's EXIF orientation, as browsers do.
  const metadata = await sharp(file).rotate().metadata()
  const width = (metadata.orientation ?? 1) >= 5 ? metadata.height : metadata.width

  const extraWidths = Object.entries(largeFolders)
    .filter(([folder]) => webPath.startsWith(folder))
    .flatMap(([, sizes]) => sizes)
  // Every width smaller than the original, plus one copy at full size when
  // the original is narrower than the largest width.
  const wanted = [...widths, ...extraWidths]
  const variantWidths = [...new Set(wanted.map((size) => Math.min(size, width)))].sort((a, b) => a - b)

  const base = join(outputDir, webPath.replace(/\.(jpe?g|png)$/i, ''))
  await mkdir(dirname(base), { recursive: true })
  for (const size of variantWidths) {
    const target = `${base}-${size}.webp`
    if (await isUpToDate(target, info.mtimeMs)) continue
    await sharp(file).rotate().resize({ width: size, withoutEnlargement: true }).webp({ quality }).toFile(target)
  }

  return [webPath, variantWidths]
}

async function removeStaleCopies(keep) {
  let removed = 0
  async function walk(folder) {
    let entries
    try {
      entries = await readdir(folder, { withFileTypes: true })
    } catch {
      return
    }
    for (const entry of entries) {
      const path = join(folder, entry.name)
      if (entry.isDirectory()) await walk(path)
      else if (!keep.has(path)) {
        await rm(path)
        removed += 1
      }
    }
  }
  await walk(outputDir)
  return removed
}

const files = await listImages(sourceDir)
const manifest = {}
const keep = new Set()
for (const file of files) {
  const entry = await optimise(file)
  if (!entry) continue
  const [webPath, variantWidths] = entry
  manifest[webPath] = variantWidths
  const base = join(outputDir, webPath.replace(/\.(jpe?g|png)$/i, ''))
  for (const size of variantWidths) keep.add(`${base}-${size}.webp`)
}
const removed = await removeStaleCopies(keep)

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
// One line per image keeps the file small and easy to read.
const lines = Object.entries(sorted).map(([path, sizes]) => `  ${JSON.stringify(path)}: ${JSON.stringify(sizes)}`)
await writeFile(manifestPath, `{\n${lines.join(',\n')}\n}\n`)
console.log(
  `Optimised ${Object.keys(sorted).length} of ${files.length} images` +
    (removed ? `, removed ${removed} old copies` : '') +
    '. Manifest: src/data/imageManifest.json',
)
