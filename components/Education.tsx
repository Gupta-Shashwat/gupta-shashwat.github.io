import Section from './Section'
import { education } from '@/data/content'
import './education.css'

export default function Education() {
  return (
    <Section id="education" label="Education">
      <div className="edu">
        {education.map(([n, text]) => <div key={n} className="card"><b>{n}</b><p>{text}</p></div>)}
      </div>
    </Section>
  )
}
