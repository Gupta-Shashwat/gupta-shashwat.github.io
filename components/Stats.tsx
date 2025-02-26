import { stats } from '@/data/content'
import './stats.css'

export default function Stats() {
  return (
    <section className="wrap">
      <ul className="stats">
        {stats.map(([n, text]) => <li key={n}><b>{n}</b>{text}</li>)}
      </ul>
    </section>
  )
}
