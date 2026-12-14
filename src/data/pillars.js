import { Camera, MessagesSquare, Palette, Coffee } from 'lucide-react'
import habloImage from '../assets/images/hablo/circle.jpg'
import somewhereImage from '../assets/images/somewhere/hero.jpg'
import artsImage from '../assets/images/arts/spirit.jpg'
import teaImage from '../assets/images/tea/sharing.jpg'

// The four Lampstand pillars. Text lives in src/i18n/content under programs.cards[key].
// Tailwind needs full class names written out, so each colour class is listed here.
export const pillars = [
  {
    key: 'habloclass',
    path: '/habloclass',
    icon: MessagesSquare,
    image: habloImage,
    active: true,
    bg: 'bg-hablo',
    text: 'text-hablo',
    textLight: 'text-hablo-light',
    tint: 'bg-hablo/15',
    onAccent: 'text-ink',
  },
  {
    key: 'somewhere',
    path: '/somewhere-in-africa',
    icon: Camera,
    image: somewhereImage,
    active: true,
    bg: 'bg-somewhere',
    text: 'text-somewhere',
    textLight: 'text-somewhere-light',
    tint: 'bg-somewhere/15',
    onAccent: 'text-white',
  },
  {
    key: 'arts',
    path: '/creative-arts',
    icon: Palette,
    image: artsImage,
    active: false,
    bg: 'bg-arts',
    text: 'text-arts',
    textLight: 'text-arts-light',
    tint: 'bg-arts/15',
    onAccent: 'text-white',
  },
  {
    key: 'teaTable',
    path: '/tea-table',
    icon: Coffee,
    image: teaImage,
    active: false,
    bg: 'bg-tea',
    text: 'text-tea',
    textLight: 'text-tea-light',
    tint: 'bg-tea/15',
    onAccent: 'text-white',
  },
]

export const pillarByKey = Object.fromEntries(pillars.map((p) => [p.key, p]))
