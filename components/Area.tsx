import Section from './Section'
import type { areas } from '@/data/content'
import './area.css'

export default function Area({ id, tone, label, title, cards }: (typeof areas)[number]) {
  return (
    <Section id={id} tone={tone} label={label} title={title}>
      <div className="grid">
        {cards.map(c => (
          <article key={c.title} className={c.wide ? 'card wide' : 'card'}>
            <b>{c.stat}</b><h3>{c.title}</h3><p>{c.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
