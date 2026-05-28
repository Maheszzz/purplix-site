import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'
import {
  caseStudies,
  portfolioItems,
  privatePortfolioItems,
  profileLinks,
  services,
  whyChooseUs,
} from '../data/siteContent'

export function ServicesPage() {
  usePageMeta(
    'Services | YourAgency',
    'Complete service stack: private NDA builds, full stack engineering, performance optimization, SEO, and growth systems.'
  )

  return (
    <PageShell shellClassName="page-services">
      <Reveal className="content-page">
        <p className="section-kicker">Services</p>
        <span className="page-icon" aria-hidden="true">
          ⚡
        </span>
        <h1>Everything We Provide</h1>
        <p className="lead">
          End-to-end delivery across product design, engineering, optimization,
          growth, and secure deployment.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profileLinks.email}>
            Discuss Your Project
          </a>
          <a
            className="btn btn-ghost"
            href="https://wa.me/919790341157"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Support
          </a>
        </div>
      </Reveal>

      <Reveal>
        <div className="section-head">
          <h2>Core Service Stack</h2>
          <p>
            From frontend experiences to backend architecture, we execute each
            stage with performance and long-term scalability in mind.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.items}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}

export function PortfolioPage() {
  usePageMeta(
    'Portfolio | YourAgency',
    'Public and private project portfolio across education tech, SaaS, operations, and white-label growth platforms.'
  )

  return (
    <PageShell shellClassName="page-portfolio">
      <Reveal className="content-page">
        <p className="section-kicker">Portfolio</p>
        <span className="page-icon" aria-hidden="true">
          ◈
        </span>
        <h1>Project Portfolio</h1>
        <p className="lead">
          Real products delivered across education, operations, product
          engineering, and private client engagements.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profileLinks.github} target="_blank" rel="noopener noreferrer">
            View GitHub Work
          </a>
          <a className="btn btn-ghost" href={profileLinks.email}>
            Request Portfolio Walkthrough
          </a>
        </div>
      </Reveal>

      <Reveal>
        <div className="section-head">
          <h2>Public Project Highlights</h2>
          <p>Selected work with visible deliverables and measurable outcomes.</p>
        </div>
        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <article className="portfolio-card" key={item.name}>
              {item.image ? (
                <img
                  src={item.image}
                  alt={`${item.name} preview`}
                  className="portfolio-image"
                  loading="lazy"
                />
              ) : null}
              <p className="tag">{item.industry}</p>
              <h3>{item.name}</h3>
              <p>{item.note}</p>
              <strong>{item.result}</strong>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="section-head">
          <h2>Private Portfolio (NDA)</h2>
          <p>
            Confidential projects executed with private repositories, secure
            workflows, and milestone-based handover.
          </p>
        </div>
        <div className="private-portfolio-grid">
          {privatePortfolioItems.map((item) => (
            <article className="portfolio-card private-portfolio-card" key={item.name}>
              <p className="tag">{item.industry}</p>
              <h3>{item.name}</h3>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}

export function CaseStudiesPage() {
  usePageMeta(
    'Case Studies | YourAgency',
    'Problem-solution-result case studies showing measurable results in performance, product workflows, and delivery quality.'
  )

  return (
    <PageShell shellClassName="page-case-studies">
      <Reveal className="content-page">
        <p className="section-kicker">Case Studies</p>
        <span className="page-icon" aria-hidden="true">
          ◎
        </span>
        <h1>How We Solve Real Problems</h1>
        <p className="lead">
          Strategy-led execution with clear problem-solution-result storytelling
          across multiple industries.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profileLinks.email}>
            Share Your Challenge
          </a>
        </div>
      </Reveal>

      <Reveal>
        <div className="case-grid">
          {caseStudies.map((study) => (
            <article className="case-card" key={study.client + study.result}>
              <h3>{study.client}</h3>
              <p className="case-line">
                <span className="case-pill case-problem">Problem</span>
                <span>{study.problem}</span>
              </p>
              <p className="case-line">
                <span className="case-pill case-solution">Solution</span>
                <span>{study.solution}</span>
              </p>
              <p className="case-line">
                <span className="case-pill case-result">Result</span>
                <span>{study.result}</span>
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}

export function AboutPage() {
  usePageMeta(
    'About | YourAgency',
    'Meet the growth-focused engineering team delivering premium UI, scalable backend systems, and long-term product support.'
  )

  return (
    <PageShell shellClassName="page-about">
      <Reveal className="content-page">
        <p className="section-kicker">About</p>
        <span className="page-icon" aria-hidden="true">
          ▲
        </span>
        <h1>About Our Team</h1>
        <p className="lead">
          We are a growth-focused technology team building high-performance
          digital products with design, engineering, and measurable execution.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
          </a>
        </div>
      </Reveal>

      <Reveal>
        <div className="section-head">
          <h2>Why Teams Work With Us</h2>
        </div>
        <div className="why-grid">
          {whyChooseUs.map((item) => (
            <article className="glass-card" key={item}>
              {item}
            </article>
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}

const blogTopics = [
  'React architecture patterns for scalable products',
  'FastAPI backend structure for production APIs',
  'Performance tuning checklist for full-stack applications',
  'Design system consistency for faster delivery cycles',
  'Secure deployment workflow for private/NDA projects',
]

export function BlogPage() {
  usePageMeta(
    'Blog | YourAgency',
    'Technical insights on React, FastAPI, product architecture, performance optimization, and secure deployment.'
  )

  return (
    <PageShell shellClassName="page-blog">
      <Reveal className="content-page">
        <p className="section-kicker">Blog</p>
        <span className="page-icon" aria-hidden="true">
          ✦
        </span>
        <h1>Insights & Technical Writing</h1>
        <p className="lead">
          Practical engineering notes on frontend systems, backend APIs,
          security, and growth-focused execution.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={profileLinks.email}>
            Request a Topic
          </a>
        </div>
      </Reveal>

      <Reveal>
        <div className="blog-list">
          {blogTopics.map((topic) => (
            <article className="service-card" key={topic}>
              <h3>{topic}</h3>
              <p>
                In-depth article placeholder. We can publish full posts here
                with examples, architecture notes, and implementation guides.
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}
