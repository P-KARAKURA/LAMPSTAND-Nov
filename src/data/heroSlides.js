// Photos that play one after another behind the home page headline.
// To change a photo: put the picture in src/assets/ (e.g. the gallery folders), import it
// below, and replace the image of a slide. Add or remove blocks to change how many play.
// position: which part of the photo stays visible on narrow screens ('center', 'top', '30% 50%'...).
import kidsWithBooks from '../assets/images/home/hero-1.jpg'
import learningCircle from '../assets/images/home/hero-2.jpg'
import smilingKids from '../assets/images/home/hero-3.jpg'
import ridgeView from '../assets/gallery/photography/the-ridge-view.jpg'
import lifeOnWater from '../assets/gallery/photography/life-on-the-water.jpg'
import community from '../assets/gallery/photography/community.jpg'

export const SLIDE_SECONDS = 6

export const heroSlides = [
  {
    image: kidsWithBooks,
    position: 'center',
    en: 'Children from the community holding their books',
    fr: 'Des enfants de la communauté tenant leurs livres',
  },
  {
    image: learningCircle,
    position: 'center',
    en: 'A HABLOCLASS learning circle',
    fr: 'Un cercle d’apprentissage HABLOCLASS',
  },
  {
    image: ridgeView,
    position: 'center',
    en: 'A road along the ridge at golden hour',
    fr: 'Une route sur la crête à l’heure dorée',
  },
  {
    image: smilingKids,
    position: 'center 30%',
    en: 'Children smiling during a Lampstand activity',
    fr: 'Des enfants souriants pendant une activité Lampstand',
  },
  {
    image: lifeOnWater,
    position: 'center',
    en: 'A boat on Lake Kivu at sunset',
    fr: 'Un bateau sur le lac Kivu au coucher du soleil',
  },
  {
    image: community,
    position: 'center 15%',
    en: 'Young people from the community',
    fr: 'Des jeunes de la communauté',
  },
]
