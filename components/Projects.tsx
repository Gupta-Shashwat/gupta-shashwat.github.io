import Section from './Section'
import { projects } from '@/data/content'
import './projects.css'

export default function Projects() {
  return (
    <Section id="projects" label="Main projects" title="Production systems I designed and shipped">
      <div className="projects">
        {projects.map(p => (
          <article key={p.title} className={`card project c-${p.tone}`}>
            <p className="meta">{p.meta}{p.link && <a href={p.link}>{new URL(p.link).host} ↗</a>}</p>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ol className="flow">{p.flow.map((step, n) => <li key={step} className={p.hot.includes(n) ? 'on' : undefined}>{step}</li>)}</ol>
            <ul className="nums">{p.nums.map(([n, text]) => <li key={text}><b>{n}</b>{text}</li>)}</ul>
            <ul className="tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
