import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowDown, GithubLogo, LinkedinLogo } from '@phosphor-icons/react'
import { person } from '../data/profile'
import { LinkButton, Scene } from './ui'
import { ease, spot } from './motion-utils'

const MAX_TILT = 9

export default function Hero() {
  const reduce = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), { stiffness: 90, damping: 16 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 90, damping: 16 })
  const enter = (i) => ({ initial: reduce ? false : { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.08 + i * 0.09, ease } })

  const onMove = (e) => {
    spot(e)
    if (reduce) return
    rotateY.set((e.clientX / window.innerWidth - 0.5) * 2 * MAX_TILT)
    rotateX.set((0.5 - e.clientY / window.innerHeight) * 2 * MAX_TILT)
  }

  return (
    <section id="top" onPointerMove={onMove} className="relative overflow-hidden">
      <div className="hero-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[100dvh] w-full max-w-[1240px] items-center gap-10 px-4 pb-14 pt-28 md:px-8 lg:grid-cols-[1.18fr_1fr]">
        <div>
          <motion.p {...enter(0)} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-g/60 bg-g/10 py-1.5 pl-3 pr-4 font-mono text-[13px] text-g">
            <span className="pu size-2 rounded-full bg-g" />{person.role}
          </motion.p>
          <motion.h1 {...enter(1)} className="display shine pb-2 text-[min(10vw,4.4rem)] leading-[1] lg:text-[min(5.4vw,4.5rem)]">
            {person.nameLines.map((l) => <span key={l} className="block">{l}</span>)}
          </motion.h1>
          <motion.div {...enter(2)} className="mt-4 grid text-xl font-medium text-b md:text-2xl">
            {person.roles.map((r, i) => <span key={r} className="role" style={{ animationDelay: `${i * 3}s` }}>{r}</span>)}
          </motion.div>
          <motion.p {...enter(3)} className="mt-5 max-w-[50ch] text-lg leading-relaxed text-mute">{person.sub}</motion.p>
          <motion.div {...enter(4)} className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="#production" solid icon={ArrowDown}>See the work</LinkButton>
            <LinkButton href={person.links.github} tone="v" icon={GithubLogo}>GitHub</LinkButton>
            <LinkButton href={person.links.linkedin} tone="b" icon={LinkedinLogo}>LinkedIn</LinkButton>
          </motion.div>
        </div>

        <motion.figure initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2, ease }} style={{ rotateX, rotateY, transformPerspective: 900 }} className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute inset-[17%] overflow-hidden rounded-full border-2 border-g/60 bg-panel">
            <img src={person.photo} alt={`Portrait of ${person.name}`} width="880" height="1100" fetchPriority="high" className="size-full scale-[1.75] object-cover object-[50%_30%]" />
          </div>
          <Scene name="orbit" label="Agent loop: retrieve, reason, act, verify" className="relative overflow-visible" />
          <figcaption className="mt-2 text-center text-sm text-mute">{person.title}</figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
