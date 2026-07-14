import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import PageShell from '../components/PageShell'
import PortfolioCard from '../components/PortfolioCard'
import Reveal from '../components/Reveal'
import TeamMemberCard from '../components/TeamMemberCard'
import usePageMeta from '../hooks/usePageMeta'
import {
  brand,
  caseStudies,
  privatePortfolioItems,
  portfolioItems,
  processSteps,
  services,
  teamMembers,
  teamPortfolioItems,
  testimonials,
  trustStats,
  whyChooseUs,
} from '../data/siteContent'

function HomePage() {
  usePageMeta(brand.siteTitle, brand.siteDescription)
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
    <PageShell shellClassName="page-home">
      <Reveal className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center" key="hero">
        <div className="flex flex-col gap-8">
          <p className="text-sm font-bold tracking-widest text-purple-400 uppercase drop-shadow-md">
            {brand.tagline} · Growth + Technology Partner
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg">
            Building High-Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 drop-shadow-xl">Digital Products</span> That Scale
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
            React.js and Next.js frontend engineering with secure FastAPI/Node.js
            backend systems, built for performance and measurable business
            growth.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <NavLink className="inline-flex items-center justify-center bg-white text-black font-semibold py-3.5 px-8 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]" to="/contact">
              Start Your Project
            </NavLink>
            <NavLink className="inline-flex items-center justify-center bg-white/10 text-white font-semibold py-3.5 px-8 rounded-full hover:bg-white/20 hover:scale-105 transition-all backdrop-blur-md border border-white/10" to="/contact">
              Book Free Consultation
            </NavLink>
            <NavLink className="inline-flex items-center justify-center bg-transparent text-gray-300 font-semibold py-3.5 px-8 rounded-full hover:text-white transition-all underline decoration-white/30 hover:decoration-white" to="/portfolio">
              View Our Work
            </NavLink>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-sm font-medium text-gray-400">
            <span className="flex items-center gap-2"><span className="text-purple-400">⚡</span> Performance-first builds</span>
            <span className="flex items-center gap-2"><span className="text-purple-400">🔒</span> Secure API architecture</span>
            <span className="flex items-center gap-2"><span className="text-purple-400">📈</span> Outcome-driven delivery</span>
          </div>
        </div>
        <div className="relative w-full max-w-lg mx-auto lg:ml-auto p-6 bg-[#13131a]/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform hover:-translate-y-2 transition-transform duration-500" role="presentation" aria-hidden="true">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 pointer-events-none"></div>
          <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-6">
            <p className="text-lg font-bold text-white">Growth Dashboard</p>
            <small className="text-xs font-medium text-gray-400 bg-white/5 py-1 px-2 rounded-md">This Month</small>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <article className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-xs text-gray-400 mb-1">Total Traffic</p>
              <strong className="block text-2xl font-bold text-white mb-2">24.8K</strong>
              <small className="text-xs font-medium text-emerald-400 bg-emerald-400/10 py-1 px-2 rounded-md">+42%</small>
            </article>
            <article className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-xs text-gray-400 mb-1">Leads Generated</p>
              <strong className="block text-2xl font-bold text-white mb-2">127</strong>
              <small className="text-xs font-medium text-emerald-400 bg-emerald-400/10 py-1 px-2 rounded-md">+18%</small>
            </article>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col justify-between overflow-hidden relative">
              <p className="text-xs text-gray-400 mb-4 z-10 relative">Conversion Rate</p>
              <div className="flex items-end gap-2 h-full z-10 relative">
                 <div className="w-1/4 bg-purple-500/40 h-1/3 rounded-t-sm"></div>
                 <div className="w-1/4 bg-purple-500/60 h-1/2 rounded-t-sm"></div>
                 <div className="w-1/4 bg-purple-500/80 h-3/4 rounded-t-sm"></div>
                 <div className="w-1/4 bg-blue-500 h-full rounded-t-sm shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] to-transparent z-0"></div>
            </div>
            <div className="col-span-1 bg-gradient-to-br from-purple-600 to-blue-600 p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-lg transform scale-105 z-10 relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)] rounded-2xl pointer-events-none"></div>
              <strong className="text-2xl font-bold text-white relative z-10">72%</strong>
              <small className="text-xs text-white/80 font-medium relative z-10">Organic</small>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="py-12 border-y border-white/5 bg-white/5 my-24 overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 opacity-70">
          <span className="text-sm font-bold tracking-widest text-gray-500 uppercase">Trusted By Growing Businesses</span>
          <span className="text-xl font-bold tracking-tight text-white/80">VISIONAL LAW</span>
          <span className="text-xl font-bold tracking-tight text-white/80">URBAN NEST</span>
          <span className="text-xl font-bold tracking-tight text-white/80">EDUVAULT</span>
          <span className="text-xl font-bold tracking-tight text-white/80">HEALTHPLUS</span>
          <span className="text-xl font-bold tracking-tight text-white/80">NEXORA</span>
        </div>
      </Reveal>

      <section ref={statsRef} className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Proof That Builds Trust</h2>
          <p className="text-lg text-gray-400">Measured execution across products, performance, and delivery.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustStats.map((item, index) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 hover:border-purple-500/50 transition-colors duration-300 relative overflow-hidden group" key={item.label}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors"></div>
              <strong className="block text-5xl font-black text-white mb-2 drop-shadow-md">
                {visibleStats[index]}
                <span className="text-purple-400">{item.suffix}</span>
              </strong>
              <p className="text-gray-400 font-medium">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col lg:flex-row gap-16 mb-16 items-end">
          <div className="max-w-2xl flex-1">
            <p className="text-sm font-bold tracking-widest text-blue-400 uppercase mb-4">02 · WHAT WE DO</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Services That Drive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Real Business Growth</span>
            </h2>
            <p className="text-xl text-gray-400">
              End-to-end digital solutions designed to build, scale, and grow
              your online presence.
            </p>
          </div>
          <div className="w-full max-w-sm bg-gradient-to-br from-[#13131a] to-black p-8 rounded-3xl border border-white/10 relative overflow-hidden group">
             <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full group-hover:bg-purple-500/40 transition-colors duration-500"></div>
            <article className="relative z-10">
              <p className="text-purple-400 font-bold text-lg mb-2">✦ Our Promise</p>
              <p className="text-white text-xl font-medium">High performance. Clean code. Measurable results.</p>
            </article>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(124,58,237,0.15)] hover:border-purple-500/50 transition-all duration-300 flex flex-col h-full group" key={service.title}>
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all">
                <div className="w-6 h-6 fill-current">
                  {renderServiceIcon(index % 5)}
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                {service.isPrivate && (
                  <span className="inline-block self-start text-xs font-bold tracking-wide text-orange-400 bg-orange-400/10 py-1 px-3 rounded-full mb-4">Private · NDA</span>
                )}
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">{service.items}</p>
                <NavLink to="/contact" className="mt-auto inline-flex items-center text-purple-400 font-medium hover:text-purple-300 transition-colors">
                  Learn more <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </NavLink>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Portfolio Highlights</h2>
          <p className="text-lg text-gray-400">Selected builds showing depth in frontend and backend execution.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <PortfolioCard item={item} key={item.name} />
          ))}
        </div>
        <div className="text-center max-w-2xl mx-auto mt-32 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Team Engineering Work</h2>
          <p className="text-lg text-gray-400">
            Open-source builds from our frontend specialist{' '}
            <a className="text-purple-400 hover:text-purple-300 underline underline-offset-4" href="https://github.com/Jeron10" target="_blank" rel="noopener noreferrer">
              @Jeron10
            </a>{' '}
            on GitHub.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamPortfolioItems.map((item) => (
            <PortfolioCard item={item} key={item.name} />
          ))}
        </div>
        <div className="mt-32 mb-16 p-8 rounded-3xl bg-orange-500/5 border border-orange-500/20 max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest text-orange-400 uppercase mb-4">PRIVATE PROJECTS · NDA</p>
          <h3 className="text-2xl font-bold text-white mb-4">Confidential Work (Visibility Restricted)</h3>
          <p className="text-gray-400 mb-8">
            A portion of client work is delivered under strict NDA. Highlights
            are intentionally blurred while outcomes are retained.
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 px-6 rounded-full border border-white/10 transition-colors"
            onClick={() => setIsNdaModalOpen(true)}
          >
            NDA available on request
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {privatePortfolioItems.map((item) => (
            <article className="relative bg-[#13131a] p-8 rounded-3xl border border-white/10 overflow-hidden group" key={item.name}>
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-10 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true">
                <span className="text-4xl mb-2">🔒</span>
                <span className="text-white font-medium tracking-wide">Confidential Preview</span>
              </div>
              <p className="inline-block text-xs font-bold tracking-widest text-blue-400 bg-blue-400/10 py-1 px-3 rounded-full mb-4">{item.industry}</p>
              <h3 className="text-2xl font-bold text-white mb-4 blur-[2px]">{item.name}</h3>
              <p className="text-gray-400 mb-6">{item.note}</p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span className="text-xs font-medium text-gray-500 bg-white/5 py-1 px-2.5 rounded-md" key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Case Studies</h2>
          <p className="text-lg text-gray-400">
            We have a dedicated team to handle end-to-end tech projects:
            frontend, backend, integrations, deployment, optimization, and
            ongoing support.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {caseStudies.map((study) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-colors group" key={study.client + study.result}>
              <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors">{study.client}</h3>
              <div className="flex flex-col gap-4">
                <p className="flex gap-4">
                  <span className="w-24 shrink-0 inline-flex items-center justify-center text-xs font-bold tracking-wider text-orange-400 bg-orange-400/10 py-1 rounded-md">PROBLEM</span>
                  <span className="text-gray-400">{study.problem}</span>
                </p>
                <p className="flex gap-4">
                  <span className="w-24 shrink-0 inline-flex items-center justify-center text-xs font-bold tracking-wider text-purple-400 bg-purple-400/10 py-1 rounded-md">SOLUTION</span>
                  <span className="text-gray-400">{study.solution}</span>
                </p>
                <p className="flex gap-4 pt-4 border-t border-white/5">
                  <span className="w-24 shrink-0 inline-flex items-center justify-center text-xs font-bold tracking-wider text-emerald-400 bg-emerald-400/10 py-1 rounded-md">RESULT</span>
                  <span className="font-semibold text-white">{study.result}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="py-24 bg-gradient-to-b from-transparent via-[#13131a] to-transparent">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16">Our 5-Step Process</h2>
          <ol className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-4 relative">
             <div className="hidden md:block absolute top-6 left-0 w-full h-px bg-white/10 -z-10"></div>
            {processSteps.map((step, index) => (
              <li className="flex flex-col items-center flex-1 w-full" key={step}>
                <span className="w-12 h-12 rounded-full bg-[#0b0b0f] border-2 border-purple-500 flex items-center justify-center text-lg font-bold text-white mb-4 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                  {index + 1}
                </span>
                <span className="text-gray-300 font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Meet the PURPLIX Team</h2>
          <p className="text-lg text-gray-400">Full stack and frontend specialists delivering design, development, and delivery.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <TeamMemberCard member={member} key={member.handle} />
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center">Why Choose Us</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((point) => (
            <article className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center flex items-center justify-center min-h-[140px] text-gray-300 font-medium hover:bg-white/10 transition-colors" key={point}>
              {point}
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center">Client Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((item, index) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 flex flex-col" key={item.company + index}>
              <p className="text-xl text-gray-300 italic mb-8 leading-relaxed">"{item.quote}"</p>
              <div className="mt-auto">
                <strong className="block text-white font-bold">{item.name}</strong>
                <small className="block text-gray-400 mb-2">{item.company}</small>
                <em className="inline-block text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md not-italic">{item.result}</em>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-3xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12 text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          <details className="group bg-[#13131a] rounded-2xl border border-white/10 overflow-hidden">
            <summary className="cursor-pointer p-6 font-semibold text-white list-none flex justify-between items-center outline-none focus-visible:ring-2 focus-visible:ring-purple-500">
              Do you only build websites?
              <span className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <p className="px-6 pb-6 text-gray-400 leading-relaxed">
              No. We are an end-to-end growth partner covering website, SEO/AEO,
              social media, and paid marketing.
            </p>
          </details>
          <details className="group bg-[#13131a] rounded-2xl border border-white/10 overflow-hidden">
            <summary className="cursor-pointer p-6 font-semibold text-white list-none flex justify-between items-center outline-none focus-visible:ring-2 focus-visible:ring-purple-500">
              Can we start with placeholders and scale later?
              <span className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <p className="px-6 pb-6 text-gray-400 leading-relaxed">
              Yes. This build is designed with clear replacement points for logos,
              testimonials, case metrics, and media.
            </p>
          </details>
          <details className="group bg-[#13131a] rounded-2xl border border-white/10 overflow-hidden">
            <summary className="cursor-pointer p-6 font-semibold text-white list-none flex justify-between items-center outline-none focus-visible:ring-2 focus-visible:ring-purple-500">
              Do you take private or NDA-based projects?
              <span className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <p className="px-6 pb-6 text-gray-400 leading-relaxed">
              Yes. We support confidential engagements with mutual NDA, private
              repositories, and secure handover workflows.
            </p>
          </details>
          <details className="group bg-[#13131a] rounded-2xl border border-white/10 overflow-hidden">
            <summary className="cursor-pointer p-6 font-semibold text-white list-none flex justify-between items-center outline-none focus-visible:ring-2 focus-visible:ring-purple-500">
              Will the website be mobile responsive?
              <span className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <p className="px-6 pb-6 text-gray-400 leading-relaxed">
              Absolutely. Every section is optimized for desktop, tablet, and
              mobile with performance-first responsive behavior.
            </p>
          </details>
          <details className="group bg-[#13131a] rounded-2xl border border-white/10 overflow-hidden">
            <summary className="cursor-pointer p-6 font-semibold text-white list-none flex justify-between items-center outline-none focus-visible:ring-2 focus-visible:ring-purple-500">
              Can you also handle SEO and lead-generation pages?
              <span className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <p className="px-6 pb-6 text-gray-400 leading-relaxed">
              Yes. We build SEO-ready architecture and campaign landing systems
              designed for conversions and measurable growth.
            </p>
          </details>
          <details className="group bg-[#13131a] rounded-2xl border border-white/10 overflow-hidden">
            <summary className="cursor-pointer p-6 font-semibold text-white list-none flex justify-between items-center outline-none focus-visible:ring-2 focus-visible:ring-purple-500">
              How quickly can we start?
              <span className="transition-transform group-open:rotate-180">↓</span>
            </summary>
            <p className="px-6 pb-6 text-gray-400 leading-relaxed">
              Usually within 24-72 hours after discovery call and scope alignment.
              Priority and NDA projects can be fast-tracked.
            </p>
          </details>
        </div>
      </Reveal>

      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">Ready to Grow Your Business Online?</h2>
        <p className="text-xl text-gray-400 mb-10">Let&apos;s build your growth engine with design + performance.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <NavLink className="inline-flex items-center justify-center bg-blue-600 text-white font-semibold py-4 px-10 rounded-full hover:bg-blue-500 hover:-translate-y-1 transition-all shadow-[0_10px_20px_rgba(37,99,235,0.4)] hover:shadow-[0_15px_30px_rgba(37,99,235,0.6)]" to="/contact">
            Let&apos;s Build Together
          </NavLink>
          <NavLink className="inline-flex items-center justify-center bg-white/5 text-white font-semibold py-4 px-10 rounded-full hover:bg-white/10 hover:-translate-y-1 transition-all border border-white/10" to="/contact">
            Get Free Strategy Call
          </NavLink>
        </div>
      </Reveal>

      {isNdaModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b0b0f]/80 backdrop-blur-sm overflow-y-auto"
          role="presentation"
          onClick={() => setIsNdaModalOpen(false)}
        >
          <section
            className="bg-[#13131a] w-full max-w-xl rounded-3xl p-8 border border-white/10 relative shadow-2xl my-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nda-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close NDA process modal"
              onClick={() => setIsNdaModalOpen(false)}
            >
              ✕
            </button>
            <p className="text-xs font-bold tracking-widest text-orange-400 uppercase mb-4">NDA Process</p>
            <h3 id="nda-modal-title" className="text-3xl font-bold text-white mb-8">How Confidential Projects Start</h3>
            <div className="flex flex-col gap-6 mb-8">
              <article className="flex gap-4 items-start">
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center font-bold text-white shrink-0">1</span>
                <div>
                  <strong className="block text-lg text-white mb-1">Intro Call</strong>
                  <p className="text-gray-400">Share your project context and confidentiality requirements.</p>
                </div>
              </article>
              <article className="flex gap-4 items-start">
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center font-bold text-white shrink-0">2</span>
                <div>
                  <strong className="block text-lg text-white mb-1">Mutual NDA</strong>
                  <p className="text-gray-400">Sign NDA before architecture docs, access, or code visibility.</p>
                </div>
              </article>
              <article className="flex gap-4 items-start">
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center font-bold text-white shrink-0">3</span>
                <div>
                  <strong className="block text-lg text-white mb-1">Scoped Delivery</strong>
                  <p className="text-gray-400">Milestone-based execution with secure handover and private repos.</p>
                </div>
              </article>
            </div>
            <div className="pt-6 border-t border-white/10">
              <NavLink className="flex w-full items-center justify-center bg-blue-600 text-white font-semibold py-3.5 rounded-xl hover:bg-blue-500 transition-colors" to="/contact">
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
