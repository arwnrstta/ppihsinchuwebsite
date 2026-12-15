/*
 * SITE CONFIGURATION
 * ------------------
 * General website settings that stay the same from one cabinet to the next:
 * organisation name, navigation, homepage text, video, social media links,
 * contact details and the AD/ART document.
 *
 * Cabinet-specific settings (cabinet name, purple theme, vision, mission)
 * live in src/config/cabinet.js instead.
 *
 * Image and document paths start with "/" and point inside the "public" folder.
 * Example: "/images/brand/logo-ppi-hsinchu.png" is the file
 *          public/images/brand/logo-ppi-hsinchu.png
 */

export const site = {
  name: 'PPI Hsinchu',
  fullName: 'Perhimpunan Pelajar Indonesia di Hsinchu',
  // The Chinese name is shown in two parts: left and right of the hero.
  chineseNameParts: ['台灣新竹印尼', '學生聯合'],
  logo: '/images/brand/logo-ppi-hsinchu.png',

  /*
   * While this is true, small "Sample" / "Draft" labels appear next to
   * temporary content so visitors are not misled.
   * Set it to false once the official content has been added.
   */
  showPlaceholderLabels: false,
}

/*
 * NAVBAR LINKS
 * Each "id" must match the id of a <section> on the page (see src/App.jsx).
 * The order here is the order in the menu. The last item is shown as the
 * red button.
 *
 * The menu TEXT is not here: it is translated in the files in src/locales/,
 * under "nav" (for example "nav" -> "about").
 */
export const navigation = [
  { id: 'home' },
  { id: 'about' },
  { id: 'events' },
  { id: 'resources' },
  { id: 'gallery' },
  { id: 'connect' },
]

/*
 * HOMEPAGE HERO
 * The button text, the scrolling words and the image description are
 * translated in src/locales/, under "hero".
 */
export const hero = {
  // The organisation's name is never translated.
  headline: 'PPI HSINCHU',
  // Which section the button in the middle of the hero image leads to.
  buttonSectionId: 'about',
  image: '/images/home/hero-temple.png',
  imageLarge: '/images/home/hero-temple-large.png',
  // Photos on the homepage cards that lead to About and Gallery.
  aboutCardImage: '/images/gallery/2025/2025_1123_09200800.jpg',
  galleryCardImage: '/images/gallery/2026/img_1580.jpg',

  /*
   * HOVER SLIDESHOWS ON THOSE TWO CARDS
   * While a visitor hovers over the card, its photo slowly crossfades
   * through these photos in a random order (each one once before any
   * repeats). The card's default photo above is always shown first.
   * To add a photo, put it in the "public" folder (resized to about 1600 px,
   * JPG, under ~400 KB) and add its path here. Leave a list empty ([]) to
   * turn that card's slideshow off.
   *
   * About Us: PPI Hsinchu itself - members, the committee, group photos.
   */
  aboutCardSlideshow: [
    '/images/gallery/2025/2025_1123_09200800.jpg',
    '/images/gallery/2025/dscf0022.jpg',
    '/images/gallery/2025/s__21266465_0.jpg',
    '/images/gallery/2025/img_8049.jpg',
    '/images/gallery/2026/img_8103.jpg',
    '/images/gallery/2026/img_1492.jpg',
  ],
  // Moments in Between: candid moments - activities, friends, celebrations.
  galleryCardSlideshow: [
    '/images/gallery/2026/img_1580.jpg',
    '/images/gallery/2026/img_1581.jpg',
    '/images/gallery/2026/img_1423.jpg',
    '/images/gallery/2026/img_8154.jpg',
    '/images/gallery/2025/dsc00177.jpg',
    '/images/gallery/2025/dscf0773.jpg',
    '/images/gallery/2025/img_7800.jpg',
    '/images/gallery/2025/img_7651.jpg',
    '/images/gallery/2025/dscf3640.jpg',
    '/images/gallery/2025/dscf3631.jpg',
    '/images/gallery/2025/dscf5959.jpg',
    '/images/gallery/2024/dsc_4235.jpg',
  ],

  /*
   * VIDEO ON THE "OUR COMMUNITY" CARD
   * A YouTube link, pasted exactly as copied (for example
   * 'https://youtu.be/abc123XYZ00'). It plays silently and on repeat behind
   * the card, like the next event's trailer on the "Upcoming Events" card,
   * but the two videos are set separately. Leave '' to keep the plain
   * gradient card.
   * communityCardVideoPoster is an optional still image (landscape) shown
   * before the video starts, or instead of it when the browser blocks
   * autoplay. Without it, YouTube's own thumbnail of the video is used.
   */
  communityCardVideoUrl: 'https://youtu.be/mz6CbDiAyOI',
  communityCardVideoPoster: '',
}

/*
 * HOMEPAGE VIDEO
 * TODO: Add the official YouTube video ID.
 * The ID is the part after "v=" in a YouTube link.
 * Example: for https://www.youtube.com/watch?v=abc123XYZ00 the ID is "abc123XYZ00".
 * While youtubeVideoId is empty, the homepage shows a "coming soon" state
 * instead of a broken player.
 *
 * The heading and description of this block are translated in src/locales/,
 * under "video".
 */
export const featuredVideo = {
  youtubeVideoId: 'S8Rp9_9hrB8',
  coverImage: '/images/leadership/kabinet_karyaraya_2627.png',
}

/*
 * YOUTUBE SPOTLIGHT (Events section)
 * A video or live stream from our YouTube channel, shown under the next
 * event in the Events section, with a link to the channel.
 *
 *   videoUrl    - the YouTube link, pasted exactly as copied. For a live
 *                 stream, use the stream's own link (YouTube Studio ->
 *                 "Share"), e.g. 'https://www.youtube.com/live/abc123XYZ00'
 *                 or 'https://youtu.be/abc123XYZ00'. A scheduled stream can
 *                 be added before it starts: YouTube shows its countdown.
 *                 Leave '' to hide the whole block.
 *   startsAt    - when the live stream starts, with the Taiwan time zone,
 *   endsAt        e.g. '2026-11-22T21:00:00+08:00'. The label then changes
 *                 by itself, using the visitor's clock:
 *                   before startsAt     -> "Live stream coming soon"
 *                   startsAt to endsAt  -> red "Live now" label
 *                   after endsAt        -> "Replay" with "Watch the replay"
 *                                          (or hidden: see afterEnd)
 *                 Leave both out for a normal video ("Featured video").
 *   afterEnd    - 'replay' (default) keeps the recording up after endsAt;
 *                 'hide' removes the whole block once the stream is over.
 *   title       - heading next to the video, per language
 *   description - one or two sentences under the heading, per language
 *   replayTitle, replayDescription - optional: used instead of title and
 *                 description once the stream has ended.
 *
 * The "Visit our channel" button uses the YouTube link in socialLinks below.
 */
export const youtubeSpotlight = {
  videoUrl: 'https://www.youtube.com/live/lQBJm4eIu-g',
  startsAt: '2026-11-14T09:00:00+08:00',
  endsAt: '2026-11-22T23:59:00+08:00',
  afterEnd: 'replay',
  replayTitle: {
    en: 'Hsinchu Open 2026: watch the replay',
    id: 'Hsinchu Open 2026: tonton siaran ulangnya',
    'zh-TW': 'Hsinchu Open 2026 直播回放',
  },
  replayDescription: {
    en: 'Missed the matches? The live stream recording is on our YouTube channel. Subscribe to catch the next one live.',
    id: 'Ketinggalan pertandingannya? Rekaman siaran langsungnya ada di kanal YouTube kami. Subscribe supaya bisa menonton siaran berikutnya secara langsung.',
    'zh-TW': '錯過比賽了嗎？直播錄影已上傳至我們的 YouTube 頻道，記得訂閱，下次一起看直播！',
  },
  title: {
    en: 'Watch Hsinchu Open 2026 live',
    id: 'Saksikan Hsinchu Open 2026 secara langsung',
    'zh-TW': '線上直播 Hsinchu Open 2026',
  },
  description: {
    en: 'Follow Hsinchu Open 2026 live on our YouTube channel and cheer on your friends from wherever you are. Subscribe so you don’t miss a match.',
    id: 'Ikuti Hsinchu Open 2026 secara langsung di kanal YouTube kami dan dukung teman-temanmu dari mana saja. Subscribe supaya tidak ketinggalan pertandingannya.',
    'zh-TW': '在我們的 YouTube 頻道收看 Hsinchu Open 2026 直播，無論身在何處都能為朋友加油！記得訂閱，精彩賽事不錯過。',
  },
}

/*
 * SOCIAL MEDIA LINKS
 * TODO: Add the official URLs.
 * Leave "url" empty ('') for accounts that do not exist yet. The website
 * shows "Coming soon" instead of a broken link.
 * "icon" must be one of the icon names in src/components/Icon.jsx.
 */
export const socialLinks = [
  { id: 'instagram', label: 'Instagram', icon: 'instagram', handle: '', url: 'https://www.instagram.com/ppihsinchu' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', handle: '', url: 'https://www.linkedin.com/company/ppihsinchu/' },
  { id: 'facebook', label: 'Facebook', icon: 'facebook', handle: '', url: 'https://www.facebook.com/ppi.hsinchu.3#' },
  { id: 'youtube', label: 'YouTube', icon: 'youtube', handle: '', url: 'https://www.youtube.com/@ppihsinchu' },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok', handle: '', url: 'https://www.tiktok.com/@ppihsinchu' },
]

/*
 * CONTACT SETTINGS
 * The contact form has no server of its own. It works in one of three ways:
 *
 * 1. formEndpoint is filled in  -> the form sends the message to that URL
 *    (for example a Formspree or Google Apps Script endpoint) and shows a
 *    success message only if the service confirms it.
 * 2. Only email is filled in    -> the form opens the visitor's own email app
 *    with the message already written. The visitor presses "Send" there.
 * 3. Both are empty             -> the form is visible but the send button is
 *    disabled, with a note explaining that contact details are coming soon.
 *
 * TODO: Add the official PPI Hsinchu email address and/or a form endpoint.
 */
export const contact = {
  email: 'ppihsinchuorg@gmail.com',
  formEndpoint: 'https://formspree.io/f/mppqrnjp', //Formspree
  /*
   * The invite link to the community group chat (for example a LINE or
   * WhatsApp group). While there are no upcoming events, the Events
   * section shows a "Join the community chat" button with this link.
   * Leave '' to hide the button.
   * TODO: Add the community chat invite link.
   */
  communityChatUrl: '',
}

/*
 * AD/ART DOCUMENT
 * TODO: Add the official AD/ART PDF.
 * 1. Save the PDF as public/documents/ad-art-ppi-hsinchu.pdf
 * 2. Change pdfPath below to '/documents/ad-art-ppi-hsinchu.pdf'
 * While pdfPath is empty, the button shows a disabled "Coming soon" state.
 */
export const adArt = {
  pdfPath: 'documents/Amandemen II AD_ART PPI Hsinchu 2025.pdf',
  lastUpdated: '2025',
}
