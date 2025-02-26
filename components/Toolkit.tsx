import Section from './Section'
import { toolkit } from '@/data/content'
import './toolkit.css'

export default function Toolkit() {
  return (
    <Section id="toolkit" label="Toolkit" title="What I work with">
      <dl className="kit">
        {Object.entries(toolkit).map(([group, items]) => (
          <div key={group}><dt>{group}</dt>{items.map(i => <dd key={i}>{i}</dd>)}</div>
        ))}
      </dl>
    </Section>
  )
}
