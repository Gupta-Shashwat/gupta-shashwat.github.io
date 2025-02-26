import CopyEmail from './CopyEmail'
import { email, github, linkedin, resume } from '@/data/content'
import './contact.css'

export default function Contact() {
  return (
    <section className="wrap contact" id="contact">
      <p className="label">Contact</p>
      <h2>Get in touch</h2>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <div className="row">
        <CopyEmail className="btn light" />
        <a className="btn" href={linkedin} rel="me">LinkedIn</a>
        <a className="btn" href={github} rel="me">GitHub</a>
        <a className="btn" href={resume} download>Resume</a>
      </div>
    </section>
  )
}
