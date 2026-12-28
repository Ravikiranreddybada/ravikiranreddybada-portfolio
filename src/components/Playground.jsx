import { useEffect, useRef, useState } from 'react'
import ApproveLab from '../labs/ApproveLab'
import EpisodeLab from '../labs/EpisodeLab'
import QueueLab from '../labs/QueueLab'
import SendLab from '../labs/SendLab'
import StockLab from '../labs/StockLab'
import { Section } from './ui'

const labs = [
  { id: 'queue', name: 'Airport queue', Lab: QueueLab, lead: 'How open desks and arrivals change the wait, and when an alert starts.' },
  { id: 'approve', name: 'Sahay approval', Lab: ApproveLab, lead: 'Pick an organisation and ask. You approve each write. This is a six-step version of the real agent, without an AI model.' },
  { id: 'send', name: 'SupMail sending', Lab: SendLab, lead: 'A send breaks in the middle. Does SupMail send the email again?' },
  { id: 'episode', name: 'Airtel safety alerts', Lab: EpisodeLab, lead: 'The safety AI sees a driver with no seatbelt and alerts the responsible manager. One problem gives one alert.' },
  { id: 'stock', name: 'Kairos stock', Lab: StockLab, lead: 'The main trade-off: more safety stock, or more days with an empty shelf.' },
]

export default function Playground() {
  const [picked, setPicked] = useState('queue')
  const list = useRef(null)
  useEffect(() => {
    const open = (e) => setPicked(e.detail)
    addEventListener('lab', open)
    return () => removeEventListener('lab', open)
  }, [])
  const at = labs.findIndex((l) => l.id === picked)
  const { Lab, lead } = labs[at]
  const keys = { ArrowRight: (at + 1) % labs.length, ArrowLeft: (at + labs.length - 1) % labs.length, Home: 0, End: labs.length - 1 }
  const onKey = (e) => {
    if (!(e.key in keys)) return
    e.preventDefault()
    setPicked(labs[keys[e.key]].id)
    list.current.children[keys[e.key]].focus()
  }
  return (
    <Section id="play" title="Try it" intro="Five small working models that I wrote for this page. The data is made up, and none of it is client code. The code you see is the code that runs.">
      <div ref={list} role="tablist" aria-label="Small models" onKeyDown={onKey} className="flex flex-wrap gap-2">
        {labs.map((l) => (
          <button key={l.id} type="button" role="tab" id={`tab-${l.id}`} aria-selected={l.id === picked} aria-controls="lab" tabIndex={l.id === picked ? 0 : -1} onClick={() => setPicked(l.id)} className="btn aria-selected:border-ink aria-selected:bg-ink aria-selected:text-bg">{l.name}</button>
        ))}
      </div>
      <div id="lab" role="tabpanel" aria-labelledby={`tab-${picked}`} key={picked} className="swap mt-8">
        <p className="mb-6 max-w-[64ch] text-lg">{lead} Change an <mark className="rounded bg-you px-1.5 font-semibold text-you-ink">amber</mark> value and watch.</p>
        <Lab />
      </div>
    </Section>
  )
}
