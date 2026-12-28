import { useState } from 'react'
import raw from '../models/send.js?raw'
import { decide } from '../models/send.js'
import Code from './Code'
import { Hint } from './parts'

const steps = [
  { name: 'CLAIM', short: 'one worker takes the email' },
  { name: 'SEND', short: 'hand it to the mail server' },
  { name: 'RECEIPT', short: 'record that the server took it' },
  { name: 'MARK SENT', short: 'update the database' },
]
// at: the last step that started. seen: what the worker knows after the break.
const cases = [
  { id: 'none', name: 'Nothing breaks', at: 3, seen: { reply: 250 } },
  { id: 'refused', name: 'Connection refused', at: 1, seen: { network: 'refused' } },
  { id: 'later', name: 'Server says try later (451)', at: 1, seen: { reply: 451 } },
  { id: 'never', name: 'Server refuses (550)', at: 1, seen: { reply: 550 } },
  { id: 'timeout', name: 'Timeout after hand-over', at: 1, seen: { network: 'timeout' } },
  { id: 'died', name: 'Worker dies during the send', at: 1, seen: { network: 'worker died' } },
  { id: 'after', name: 'Crash after the receipt', at: 3, seen: { receipt: true } },
]
const endings = {
  sent: 'Sent. The server took the email, and the database says so.',
  recorded: 'Not sent again. The receipt shows that the server already took it, so SupMail only marks it sent.',
  retry: 'Sends again by itself. The server clearly did not take the email.',
  rejected: 'Failed. The server refused it for good, so another try cannot help.',
  ask: 'Not sent again. The email may have arrived, so SupMail marks it failed and asks you.',
}

export default function SendLab() {
  const [picked, setPicked] = useState('timeout')
  const { at, seen } = cases.find((c) => c.id === picked)
  const result = decide(seen)
  const done = result === 'sent' || result === 'recorded'
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start">
      <div className="scene panel lg:sticky lg:top-24">
        <div className="flex flex-wrap gap-2 p-4 md:p-6" role="group" aria-label="Where the send breaks">
          {cases.map((c) => <button key={c.id} type="button" aria-pressed={c.id === picked} onClick={() => setPicked(c.id)} className="min-h-11 rounded-[0.625rem] border border-line px-3 text-left text-[0.9375rem] leading-tight aria-pressed:border-you aria-pressed:bg-you aria-pressed:font-bold aria-pressed:text-you-ink">{c.name}</button>)}
        </div>
        <ol className="grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-4">
          {steps.map((s, i) => {
            const state = done || i < at ? 'done' : i === at ? 'broke here' : 'not reached'
            const look = { done: 'bg-run-soft', 'broke here': 'bg-run text-bg', 'not reached': 'bg-bg text-mute' }[state]
            return (
              <li key={s.name} className={`flex flex-col p-3 transition-colors duration-300 ${look}`}>
                <span className="font-mono text-sm font-bold">{s.name}</span>
                <span className="mt-1 text-sm leading-tight">{s.short}</span>
                <span className="mt-auto pt-3 text-sm font-bold">{state}</span>
              </li>
            )
          })}
        </ol>
        <p className="min-h-28 p-4 text-xl font-bold leading-snug md:p-6" role="status">{endings[result]}</p>
        <Hint>choose <b>Timeout after hand-over</b>. SupMail does not guess, and it does not send a second copy by itself.</Hint>
      </div>
      <Code file="send.js" raw={raw} dials={{}} values={{}} on={result} />
    </div>
  )
}
