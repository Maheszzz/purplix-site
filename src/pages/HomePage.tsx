import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'
import {
  caseStudies,
  privatePortfolioItems,
  portfolioItems,
  processSteps,
  services,
  testimonials,
  trustStats,
  whyChooseUs,
} from '../data/siteContent'

function HomePage() {
  const [isNdaModalOpen, setIsNdaModalOpen] = useState(false)

  const renderServiceIcon = (variant: number) => {
    if (variant === 0) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 6h16v10H4zM8 20h8M10 16h4" />
        </svg>
      )
    }
    if (variant === 1) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l8 4-8 4-8-4 8-4zm8 8-8 4-8-4m16 4-8 4-8-4" />
        </svg>
      )
    }
    if (variant === 2) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 14a8 8 0 1016 0M12 10v4l2 2" />
        </svg>
      )
    }
    if (variant === 3) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4zm0 7v4m0 3h.01" />
        </svg>
      )
    }
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 17a4 4 0 010-8 6 6 0 0111.7-1.5A3.5 3.5 0 1118 17H6zm6-6v7m-3-3h6" />
      </svg>
    )
  }

  const [visibleStats, setVisibleStats] = useState<number[]>(
    trustStats.map(() => 0),
  )
  const statsRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const node = statsRef.current
    if (!node) return

    let animated = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated) return
        animated = true
        const start = performance.now()
        const duration = 1000

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          setVisibleStats(
            trustStats.map((stat) => Math.round(stat.value * progress)),
          )
          if (progress < 1) requestAnimationFrame(tick)
        }

        requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isNdaModalOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsNdaModalOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isNdaModalOpen])

  return (
    <PageShell>
      <Reveal className="section hero-premium" key="hero">
        <div className="hero-copy">
          <p className="eyebrow">Maheswaran M · Growth + Technology Partner</p>
          <h1>
            Building High-Performance <span>Digital Products</span> That Scale
          </h1>
          <p className="lead">
            React.js and Next.js frontend engineering with secure FastAPI/Node.js
            backend systems, built for performance and measurable business
            growth.
          </p>
          <div className="hero-actions hero-actions-left">
            <NavLink className="btn btn-primary" to="/contact">
              Start Your Project
            </NavLink>
            <NavLink className="btn btn-ghost" to="/contact">
              Book Free Consultation
            </NavLink>
            <NavLink className="btn btn-ghost" to="/portfolio">
              View Our Work
            </NavLink>
          </div>
          <div className="hero-proof">
            <span>⚡ Performance-first builds</span>
            <span>🔒 Secure API architecture</span>
            <span>📈 Outcome-driven delivery</span>
          </div>
        </div>
        <div className="dashboard-panel" role="presentation" aria-hidden="true">
          <div className="dashboard-top">
            <p>Growth Dashboard</p>
            <small>This Month</small>
          </div>
          <div className="dashboard-metrics">
            <article>
              <p>Total Traffic</p>
              <strong>24.8K</strong>
              <small>+42% vs last month</small>
            </article>
            <article>
              <p>Leads Generated</p>
              <strong>127</strong>
              <small>+18% vs last month</small>
            </article>
            <article>
              <p>Conversion Rate</p>
              <strong>5.6%</strong>
              <small>+18% vs last month</small>
            </article>
          </div>
          <div className="dashboard-charts">
            <div className="chart-grid">
              <span className="chart-line chart-line-a"></span>
              <span className="chart-line chart-line-b"></span>
              <span className="chart-line chart-line-c"></span>
            </div>
            <div className="chart-donut">
              <strong>72%</strong>
              <small>Organic</small>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="section trust-strip-wrap">
        <div className="trust-strip">
          <span className="trust-label">Trusted By Growing Businesses</span>
          <span>VISIONAL LAW</span>
          <span>URBAN NEST</span>
          <span>EDUVAULT</span>
          <span>HEALTHPLUS</span>
          <span>NEXORA</span>
        </div>
      </Reveal>

      <section ref={statsRef} className="section stats-section reveal is-visible">
        <div className="section-head">
          <h2>Proof That Builds Trust</h2>
          <p>Measured execution across products, performance, and delivery.</p>
        </div>
        <div className="stats-grid">
          {trustStats.map((item, index) => (
            <article className="metric-card" key={item.label}>
              <span className={`metric-icon metric-icon-${index % 4}`}></span>
              <strong>
                {visibleStats[index]}
                {item.suffix}
              </strong>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <Reveal className="services-premium">
        <div className="services-top">
          <div className="section-head">
            <p className="section-kicker">02 · WHAT WE DO</p>
            <h2>
              Services That Drive <span>Real Business Growth</span>
            </h2>
            <p>
              End-to-end digital solutions designed to build, scale, and grow
              your online presence.
            </p>
          </div>
          <div className="promise-card">
            <article>
              <p className="promise-title">✦ Our Promise</p>
              <p>High performance. Clean code. Measurable results.</p>
            </article>
            <div className="cube-visual" aria-hidden="true"></div>
          </div>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card service-card-premium" key={service.title}>
              <div className={`service-icon service-icon-${index % 5}`}>
                {renderServiceIcon(index % 5)}
              </div>
              <div className="service-content">
                {service.isPrivate && (
                  <span className="service-badge">Private · NDA</span>
                )}
                <h3>{service.title}</h3>
                <p>{service.items}</p>
                <NavLink to="/contact" className="service-link">
                  Learn more →
                </NavLink>
              </div>
              <span className="service-arrow">→</span>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="section-head">
          <h2>Portfolio Highlights</h2>
          <p>Selected builds showing depth in frontend and backend execution.</p>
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
              ) : (
                <div className="image-placeholder">
                  <span>{item.name}</span>
                  <small>Project Image Placeholder</small>
                </div>
              )}
              <p className="tag">{item.industry}</p>
              <h3>{item.name}</h3>
              <p>{item.note}</p>
              <strong>{item.result}</strong>
            </article>
          ))}
        </div>
        <div className="private-portfolio-head">
          <p className="section-kicker">PRIVATE PROJECTS · NDA</p>
          <h3>Confidential Work (Visibility Restricted)</h3>
          <p>
            A portion of client work is delivered under strict NDA. Highlights
            are intentionally blurred while outcomes are retained.
          </p>
          <button
            type="button"
            className="btn btn-ghost nda-cta"
            onClick={() => setIsNdaModalOpen(true)}
          >
            NDA available on request
          </button>
        </div>
        <div className="private-portfolio-grid">
          {privatePortfolioItems.map((item) => (
            <article className="portfolio-card private-portfolio-card" key={item.name}>
              <div className="private-preview" aria-hidden="true">
                <span className="private-lock">🔒</span>
                <span>Confidential Preview</span>
              </div>
              <p className="tag">{item.industry}</p>
              <h3>{item.name}</h3>
              <p>{item.note}</p>
              <div className="private-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="section-head">
          <h2>Case Studies</h2>
          <p>
            We have a dedicated team to handle end-to-end tech projects:
            frontend, backend, integrations, deployment, optimization, and
            ongoing support.
          </p>
        </div>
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

      <Reveal className="process-section">
        <h2>Our 5-Step Process</h2>
        <ol className="process-line">
          {processSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          {whyChooseUs.map((point) => (
            <article className="glass-card" key={point}>
              {point}
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2>Client Testimonials</h2>
        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={item.company + index}>
              <p>"{item.quote}"</p>
              <strong>{item.name}</strong>
              <small>{item.company}</small>
              <em>{item.result}</em>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="faq-section">
        <h2>FAQ</h2>
        <details>
          <summary>Do you only build websites?</summary>
          <p>
            No. We are an end-to-end growth partner covering website, SEO/AEO,
            social media, and paid marketing.
          </p>
        </details>
        <details>
          <summary>Can we start with placeholders and scale later?</summary>
          <p>
            Yes. This build is designed with clear replacement points for logos,
            testimonials, case metrics, and media.
          </p>
        </details>
        <details>
          <summary>Do you take private or NDA-based projects?</summary>
          <p>
            Yes. We support confidential engagements with mutual NDA, private
            repositories, and secure handover workflows.
          </p>
        </details>
        <details>
          <summary>Will the website be mobile responsive?</summary>
          <p>
            Absolutely. Every section is optimized for desktop, tablet, and
            mobile with performance-first responsive behavior.
          </p>
        </details>
        <details>
          <summary>Can you also handle SEO and lead-generation pages?</summary>
          <p>
            Yes. We build SEO-ready architecture and campaign landing systems
            designed for conversions and measurable growth.
          </p>
        </details>
        <details>
          <summary>How quickly can we start?</summary>
          <p>
            Usually within 24-72 hours after discovery call and scope alignment.
            Priority and NDA projects can be fast-tracked.
          </p>
        </details>
      </Reveal>

      <Reveal className="final-cta">
        <h2>Ready to Grow Your Business Online?</h2>
        <p>Let&apos;s build your growth engine with design + performance.</p>
        <div className="hero-actions">
          <NavLink className="btn btn-primary" to="/contact">
            Let&apos;s Build Together
          </NavLink>
          <NavLink className="btn btn-ghost" to="/contact">
            Get Free Strategy Call
          </NavLink>
        </div>
      </Reveal>

      {isNdaModalOpen && (
        <div
          className="nda-modal-overlay"
          role="presentation"
          onClick={() => setIsNdaModalOpen(false)}
        >
          <section
            className="nda-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nda-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="nda-close"
              aria-label="Close NDA process modal"
              onClick={() => setIsNdaModalOpen(false)}
            >
              ✕
            </button>
            <p className="section-kicker">NDA Process</p>
            <h3 id="nda-modal-title">How Confidential Projects Start</h3>
            <div className="nda-steps">
              <article>
                <strong>1. Intro Call</strong>
                <p>Share your project context and confidentiality requirements.</p>
              </article>
              <article>
                <strong>2. Mutual NDA</strong>
                <p>Sign NDA before architecture docs, access, or code visibility.</p>
              </article>
              <article>
                <strong>3. Scoped Delivery</strong>
                <p>Milestone-based execution with secure handover and private repos.</p>
              </article>
            </div>
            <div className="hero-actions">
              <NavLink className="btn btn-primary" to="/contact">
                Start Confidential Project
              </NavLink>
            </div>
          </section>
        </div>
      )}
    </PageShell>
  )
}

export default HomePage
