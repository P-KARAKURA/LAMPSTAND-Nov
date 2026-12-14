import About from '../components/sections/About.jsx'
import Contact from '../components/sections/Contact.jsx'
import GalleryStrip from '../components/sections/GalleryStrip.jsx'
import GetInvolved from '../components/sections/GetInvolved.jsx'
import HappeningNow from '../components/sections/HappeningNow.jsx'
import Hero from '../components/sections/Hero.jsx'
import Impact from '../components/sections/Impact.jsx'
import Programs from '../components/sections/Programs.jsx'
import QuoteBand from '../components/sections/QuoteBand.jsx'
import Stories from '../components/sections/Stories.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Programs />
      <HappeningNow />
      <QuoteBand />
      <Impact />
      <Stories />
      <GalleryStrip />
      <GetInvolved />
      <Contact />
    </>
  )
}
