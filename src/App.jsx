import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Playground from './components/Playground'
import Proof from './components/Proof'
import Tools from './components/Tools'
import About from './components/About'
import Contact from './components/Contact'
import PixelField from './motion/PixelField'
import Pointer from './motion/Pointer'
import SmoothScroll from './motion/SmoothScroll'

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">Skip to the work</a>
      <PixelField />
      <Nav />
      <main className="relative z-[1]">
        <Hero />
        <Projects />
        <Playground />
        <Proof />
        <Tools />
        <About />
      </main>
      <Contact />
      <SmoothScroll />
      <Pointer />
    </>
  )
}
