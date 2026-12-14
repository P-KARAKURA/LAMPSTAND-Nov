// ─────────────────────────────────────────────────────────────────────────────
// THE GALLERY PAGE (/gallery)
//
// To ADD a painting or a photo:
//   1. Put the picture in the right folder:
//        src/assets/gallery/paintings/      ← paintings and art
//        src/assets/gallery/photography/    ← photography
//      Any size is fine: `npm run build` shrinks big pictures and turns the
//      file name into a web-safe one (e.g. "My Painting.PNG" → "my-painting.jpg").
//   2. That's it. It appears on the page.
//   3. Optional: give it a title, artist, year or description in `captions` below.
//      Use the folder and the web-safe file name, e.g. 'paintings/my-painting.jpg'.
//
// To REMOVE one: delete the file (and its caption, if it has one).
// Pictures with a caption come first, in the order below; the rest follow by name.
//
// To add a NEW CATEGORY (e.g. "Sculpture"): create a new folder next to the
// others and add it to `categories` with its English and French names.
// ─────────────────────────────────────────────────────────────────────────────

export const categories = [
  { folder: 'paintings', en: 'Paintings & art', fr: 'Peinture et art', color: 'bg-arts', text: 'text-arts-light' },
  { folder: 'photography', en: 'Photography', fr: 'Photographie', color: 'bg-somewhere', text: 'text-somewhere-light' },
]

export const captions = {
  'paintings/surviving-the-barren-land.jpg': {
    artist: '', // e.g. 'Jean Mupenzi'
    year: '',
    en: { title: 'Surviving the Barren Land', text: 'A visual reflection on survival, migration, uncertainty, and the enduring search for hope.' },
    fr: { title: 'Survivre à la terre aride', text: 'Une réflexion visuelle sur la survie, la migration, l’incertitude et la quête obstinée d’espérance.' },
  },
  'paintings/artists-at-work.jpg': {
    en: { title: 'Artists at work', text: '' },
    fr: { title: 'Artistes à l’œuvre', text: '' },
  },
  'paintings/painting-by-the-window.jpg': {
    en: { title: 'A painting in progress', text: '' },
    fr: { title: 'Une peinture en cours', text: '' },
  },
  'photography/the-ridge-view.jpg': {
    en: { title: 'The Ridge View', text: 'Rolling green hills, quiet roads, and the horizon at golden hour.' },
    fr: { title: 'Vue sur la crête', text: 'Des collines verdoyantes, des routes tranquilles et l’horizon à l’heure dorée.' },
  },
  'photography/brothers-in-mind.jpg': {
    en: { title: 'Brothers in Mind', text: 'Shared laughter, strong bonds, and the welcoming warmth of local youth.' },
    fr: { title: 'Frères d’esprit', text: 'Des rires partagés, des liens forts et la chaleur accueillante de la jeunesse locale.' },
  },
  'photography/pure-joy.jpg': {
    en: { title: 'Pure Joy', text: 'Unfiltered smiles, playful moments, and the bright energy of childhood.' },
    fr: { title: 'Pure joie', text: 'Des sourires spontanés, des moments de jeu et l’énergie lumineuse de l’enfance.' },
  },
  'photography/life-on-the-water.jpg': {
    en: { title: 'Life on the Water', text: '' },
    fr: { title: 'La vie sur l’eau', text: '' },
  },
  'photography/lakeside.jpg': {
    en: { title: 'Lakeside Sanctuary', text: 'Green slopes meeting peaceful waters under blue skies.' },
    fr: { title: 'Refuge au bord du lac', text: 'Des pentes verdoyantes qui rejoignent des eaux paisibles sous un ciel bleu.' },
  },
  'photography/young-readers.jpg': {
    en: { title: 'Young Readers', text: '' },
    fr: { title: 'Jeunes lecteurs', text: '' },
  },
  'photography/the-game.jpg': {
    en: { title: 'The Game', text: 'Movement and joy on the playing field.' },
    fr: { title: 'Le match', text: 'Mouvement et joie sur le terrain de jeu.' },
  },
  'photography/bukavu.jpg': {
    en: { title: 'Bukavu', text: '' },
    fr: { title: 'Bukavu', text: '' },
  },
}

// ── Nothing to edit below: this collects every picture from the folders. ──
const files = import.meta.glob('../assets/gallery/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' })
const captionOrder = Object.keys(captions)

export const galleryPieces = Object.entries(files)
  .map(([path, image]) => {
    const key = path.replace('../assets/gallery/', '')
    const folder = key.split('/')[0]
    return { key, folder, image, caption: captions[key] }
  })
  .filter((piece) => categories.some((c) => c.folder === piece.folder))
  .sort((a, b) => {
    const ia = captionOrder.indexOf(a.key)
    const ib = captionOrder.indexOf(b.key)
    if (ia !== -1 || ib !== -1) return (ia === -1 ? Infinity : ia) - (ib === -1 ? Infinity : ib)
    return a.key.localeCompare(b.key)
  })
