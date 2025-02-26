import { resume } from '@/data/content'
import './nav.css'

const links = [['projects', 'Projects'], ['ai', 'AI'], ['backend', 'Backend'], ['cloud', 'Cloud'], ['experience', 'Experience']]

export default function Nav() {
  return (
    <header className="top">
      <nav className="bar" aria-label="Main">
        <a className="logo" href="#main">Shashwat Gupta</a>
        <div className="links">
          {links.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
        </div>
        <a className="btn sm light" href={resume} download>Resume</a>
      </nav>
    </header>
  )
}
