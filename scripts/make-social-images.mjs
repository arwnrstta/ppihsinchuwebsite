/*
 * SOCIAL PREVIEW IMAGES
 * ---------------------
 * Makes the picture shown when the website is shared on WhatsApp, LINE,
 * Instagram, Facebook, X and so on, plus the icon used when someone adds
 * the website to an iPhone home screen:
 *
 *     public/images/brand/og-image.jpg   (1200 x 630)
 *     public/apple-touch-icon.png        (180 x 180)
 *
 * Both are built from the logo and the homepage gate image. Run it again
 * after changing either of those:
 *
 *     node scripts/make-social-images.mjs
 */
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')
const logo = join(publicDir, 'images/brand/logo-ppi-hsinchu.png')
const gate = join(publicDir, 'images/home/hero-temple-large.png')

const width = 1200
const height = 630

// Cream fading into soft pink, like the top of the homepage, with the text.
const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.25" stop-color="#FBF6EE"/>
      <stop offset="1" stop-color="#F3D9DE"/>
    </linearGradient>
    <linearGradient id="red" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.2" stop-color="#CE1126"/>
      <stop offset="1" stop-color="#8B1423"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <text x="72" y="345" font-family="Arial Black, Arial, sans-serif" font-weight="900"
        font-size="92" fill="url(#red)" letter-spacing="-2">PPI HSINCHU</text>
  <text x="76" y="410" font-family="Arial, sans-serif" font-weight="700"
        font-size="30" fill="#8B1423">Perhimpunan Pelajar Indonesia di Hsinchu</text>
  <text x="76" y="456" font-family="Arial, sans-serif" font-size="26"
        fill="#4a4b47">Indonesian Student Association in Hsinchu, Taiwan</text>
  <rect x="76" y="520" width="220" height="48" rx="24" fill="#CE1126"/>
  <text x="186" y="552" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700"
        font-size="22" fill="#ffffff">ppihsinchu.org</text>
</svg>`)

const gateImage = await sharp(gate).resize({ width: 520 }).toBuffer()
const gateHeight = (await sharp(gateImage).metadata()).height
const logoImage = await sharp(logo).resize({ height: 150 }).toBuffer()

await sharp(background)
  .composite([
    { input: gateImage, left: width - 520 + 30, top: height - gateHeight + 30 },
    { input: logoImage, left: 72, top: 70 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(join(publicDir, 'images/brand/og-image.jpg'))

// iPhone home-screen icon: the logo centred on white (iOS adds the corners).
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(logo).resize({ width: 150, height: 150, fit: 'inside' }).toBuffer(), gravity: 'center' }])
  .png()
  .toFile(join(publicDir, 'apple-touch-icon.png'))

console.log('Made public/images/brand/og-image.jpg and public/apple-touch-icon.png')
