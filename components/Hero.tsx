import { Fragment, type ReactNode } from 'react'
import CopyEmail from './CopyEmail'
import { github, linkedin } from '@/data/content'
import './hero.css'

const about: [string, ReactNode][] = [
  ['name', 'Shashwat Gupta'],
  ['role', 'AI Engineer'],
  ['now', <>Creatium <em># since Mar 2025</em></>],
  ['before', 'Neusort, founding team'],
  ['focus', <>[<i>AI systems</i>, <i>backend</i>, <i>cloud</i>]</>],
  ['stack', '[Python, TypeScript, Node.js,\n        FastAPI, LangChain, Kubernetes]'],
  ['degree', 'B.Tech CSE, CGPA 9.18'],
]

export default function Hero() {
  return (
    <section className="hero wrap">
      <div>
        <p className="label">Shashwat Gupta · Lucknow, India</p>
        <h1>Software developer building <span className="ai">AI systems</span>, <span className="be">backends</span> and <span className="cl">cloud infrastructure</span>.</h1>
        <p className="sub">Nearly three years shipping production systems at Creatium and Neusort, from design to deployment and monitoring.</p>
        <div className="row">
          <a className="btn light" href="#projects">See projects</a>
          <CopyEmail />
          <a className="btn" href={linkedin} rel="me">LinkedIn</a>
          <a className="btn" href={github} rel="me">GitHub</a>
        </div>
      </div>
      <figure className="card term" aria-label="Profile summary">
        <div className="term-top"><i /><i /><i /><span>about.yml</span></div>
        <pre><code>
          {about.map(([k, v], n) => <Fragment key={k}>{n > 0 && '\n'}<b>{k}</b>: {v}</Fragment>)}
          <span className="caret" />
        </code></pre>
      </figure>
    </section>
  )
}
