import About from '../components/sections/About.jsx'
import Contact from '../components/sections/Contact.jsx'
import GetInvolved from '../components/sections/GetInvolved.jsx'
import Hero from '../components/sections/Hero.jsx'
import Impact from '../components/sections/Impact.jsx'
import Programs from '../components/sections/Programs.jsx'
import Stories from '../components/sections/Stories.jsx'
import TeaTable from '../components/sections/TeaTable.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Programs />
      <Impact />
      <Stories />
      <GetInvolved />
      <TeaTable />
      <Contact />
    </>
  )
}
