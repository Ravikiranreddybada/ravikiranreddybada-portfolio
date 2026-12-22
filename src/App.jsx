import Nav from './components/Nav'
import Hero from './components/Hero'
import Production from './components/Production'
import Systems from './components/Systems'
import Agents from './components/Agents'
import Proof from './components/Proof'
import Toolbelt from './components/Toolbelt'
import Contributions from './components/Contributions'
import About from './components/About'
import Contact from './components/Contact'
import { sceneCss } from './scenes/scenes'

export default function App() {
  return (
    <>
      <style>{sceneCss}</style>
      <a href="#production" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-g focus:px-4 focus:py-2 focus:text-on">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Production />
        <Systems />
        <Agents />
        <Proof />
        <Toolbelt />
        <Contributions />
        <About />
      </main>
      <Contact />
    </>
  )
}
