import Section from './Section'
import { jobs } from '@/data/content'
import './experience.css'

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I have worked">
      <ol className="jobs">
        {jobs.map(j => (
          <li key={j.role} className="card">
            <div><h3>{j.role}</h3><p>{j.org}</p></div>
            <p>{j.text}</p>
            <time>{j.when}</time>
          </li>
        ))}
      </ol>
    </Section>
  )
}
