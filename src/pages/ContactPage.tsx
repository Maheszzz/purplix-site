import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'
import { profileLinks } from '../data/siteContent'

function ContactPage() {
  return (
    <PageShell>
      <Reveal className="simple-page">
        <p className="eyebrow">Let&apos;s Connect</p>
        <h1>Start Your Next Project</h1>
        <p className="lead">
          Open to full stack, frontend, backend, and freelance opportunities.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profileLinks.email}>
            Email Me
          </a>
          <a
            className="btn btn-ghost"
            href={profileLinks.github}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub
          </a>
          <a
            className="btn btn-ghost"
            href={profileLinks.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
    </PageShell>
  )
}

export default ContactPage
