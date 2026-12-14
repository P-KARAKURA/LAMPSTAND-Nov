import { santaCamp } from './events.js'
import santaImage from '../assets/images/somewhere/santa.jpg'
import habloImage from '../assets/images/hablo/circle.jpg'

// Ads shown in the promo card at the bottom left of every page. They rotate every few seconds.
// To add an ad: copy one block, give it a new id, an image, a page link (path) and the
// text in English (en) and French (fr).
// until (optional): the ad hides itself after this date and time (Kigali time, +02:00).
// To remove an ad: delete its block.
export const promos = [
  {
    id: 'santa-camp',
    image: santaImage,
    path: santaCamp.path,
    until: santaCamp.until,
    accent: 'bg-santa text-white',
    en: {
      tag: 'December 19–21',
      title: 'Santa Camp',
      text: 'Three days of fun for kids with Somewhere in Africa.',
      cta: 'Learn more',
    },
    fr: {
      tag: 'Du 19 au 21 décembre',
      title: 'Santa Camp',
      text: 'Trois jours de fête pour les enfants avec Somewhere in Africa.',
      cta: 'En savoir plus',
    },
  },
  {
    id: 'habloclass-enrolment',
    image: habloImage,
    path: '/habloclass#hours',
    accent: 'bg-hablo text-ink',
    en: {
      tag: 'Enrolment open',
      title: 'Join HABLOCLASS',
      text: 'Mon–Fri 5–8 PM, weekends 11 AM–5 PM. Learn, practise and teach back.',
      cta: 'See the hours',
    },
    fr: {
      tag: 'Inscriptions ouvertes',
      title: 'Rejoignez HABLOCLASS',
      text: 'Lun–ven 17 h–20 h, week-end 11 h–17 h. Apprendre, pratiquer, transmettre.',
      cta: 'Voir les horaires',
    },
  },
]

export function activePromos(now = new Date()) {
  return promos.filter((p) => !p.until || now <= new Date(p.until))
}
