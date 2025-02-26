import Area from '@/components/Area'
import Contact from '@/components/Contact'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
import Projects from '@/components/Projects'
import Stats from '@/components/Stats'
import Toolkit from '@/components/Toolkit'
import { areas } from '@/data/content'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Projects />
        {areas.map(a => <Area key={a.id} {...a} />)}
        <Experience />
        <Toolkit />
        <Education />
        <Contact />
      </main>
      <footer className="wrap foot"><span>Shashwat Gupta</span><span>Lucknow, India</span></footer>
    </>
  )
}
