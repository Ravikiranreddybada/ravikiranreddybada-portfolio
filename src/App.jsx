import Nav from './components/Nav'
import Hero from './components/Hero'
import ClientWork from './components/ClientWork'
import Systems from './components/Systems'
import Proof from './components/Proof'
import Tools from './components/Tools'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">Skip to the work</a>
      <Nav />
      <main>
        <Hero />
        <ClientWork />
        <Systems />
        <Proof />
        <Tools />
        <About />
      </main>
      <Contact />
    </>
  )
}
