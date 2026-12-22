import { siApachekafka, siClaude, siDocker, siDuckdb, siFastapi, siGithubactions, siGooglegemini, siKubernetes, siLanggraph, siMlflow, siModelcontextprotocol, siMongodb, siNextdotjs, siOpencv, siOpentelemetry, siPandas, siPostgresql, siPython, siPytorch, siReact, siRedis, siScikitlearn, siTerraform, siThreedotjs, siTimescale, siTypescript } from 'simple-icons'
import { Panel, Section } from './ui'
import { toneVar } from './motion-utils'

const rows = [
  { label: 'Agents and ML', tone: 'g', time: '38s', items: [['LangGraph', siLanggraph], ['MCP', siModelcontextprotocol], ['Claude', siClaude], ['Gemini', siGooglegemini], ['PyTorch', siPytorch], ['scikit-learn', siScikitlearn], ['MLflow', siMlflow], ['OpenCV', siOpencv], ['pandas', siPandas]] },
  { label: 'Backend and data', tone: 'b', time: '44s', reverse: true, items: [['Python', siPython], ['FastAPI', siFastapi], ['Kafka', siApachekafka], ['PostgreSQL', siPostgresql], ['TimescaleDB', siTimescale], ['MongoDB', siMongodb], ['Redis', siRedis], ['DuckDB', siDuckdb]] },
  { label: 'Frontend and cloud', tone: 'v', time: '50s', items: [['TypeScript', siTypescript], ['React', siReact], ['Next.js', siNextdotjs], ['Three.js', siThreedotjs], ['Docker', siDocker], ['Kubernetes', siKubernetes], ['Terraform', siTerraform], ['GitHub Actions', siGithubactions], ['OpenTelemetry', siOpentelemetry]] },
]

function Tool({ name, icon, hidden }) {
  return (
    <li aria-hidden={hidden || undefined} className="mr-3 flex shrink-0 items-center gap-3 rounded-xl border border-[color-mix(in_srgb,var(--tone)_45%,transparent)] bg-panel px-5 py-3 font-medium transition-transform hover:-translate-y-1">
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true"><path d={icon.path} fill="var(--tone)" /></svg>{name}
    </li>
  )
}

export default function Toolbelt() {
  return (
    <Section id="toolbelt" title="Toolbelt" tone="v">
      <Panel tone="v" tone2="b" className="space-y-6 py-7">
        {rows.map((r) => (
          <div key={r.label} style={{ '--tone': toneVar[r.tone] }}>
            <h3 className="px-6 font-mono text-sm text-(--tone)">{r.label}</h3>
            <div className="marquee-row overflow-hidden pb-1 pt-3">
              <ul className="marquee flex w-max" style={{ '--time': r.time, animationDirection: r.reverse ? 'reverse' : 'normal' }}>
                {[0, 1, 2, 3].flatMap((copy) => r.items.map(([name, icon]) => <Tool key={`${copy}-${name}`} name={name} icon={icon} hidden={copy > 0} />))}
              </ul>
            </div>
          </div>
        ))}
      </Panel>
    </Section>
  )
}
