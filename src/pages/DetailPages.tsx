import PageShell from '../components/PageShell'
import PortfolioCard from '../components/PortfolioCard'
import Reveal from '../components/Reveal'
import TeamMemberCard from '../components/TeamMemberCard'
import usePageMeta from '../hooks/usePageMeta'
import {
  brand,
  caseStudies,
  portfolioItems,
  privatePortfolioItems,
  profileLinks,
  services,
  teamMembers,
  teamPortfolioItems,
  whyChooseUs,
} from '../data/siteContent'

export function ServicesPage() {
  usePageMeta(
    `Services | ${brand.name}`,
    'Complete service stack: private NDA builds, full stack engineering, performance optimization, SEO, and growth systems.'
  )

  return (
    <PageShell shellClassName="page-services">
      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-sm font-bold tracking-widest text-blue-400 uppercase drop-shadow-md mb-6">Services</p>
        <span className="inline-block text-6xl mb-8 drop-shadow-lg" aria-hidden="true">
          ⚡
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg mb-8">Everything We Provide</h1>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">
          End-to-end delivery across product design, engineering, optimization,
          growth, and secure deployment.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="inline-flex items-center justify-center bg-white text-black font-semibold py-3.5 px-8 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]" href={profileLinks.email}>
            Discuss Your Project
          </a>
          <a
            className="inline-flex items-center justify-center bg-white/10 text-white font-semibold py-3.5 px-8 rounded-full hover:bg-white/20 hover:scale-105 transition-all backdrop-blur-md border border-white/10"
            href="https://wa.me/919790341157"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Support
          </a>
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Core Service Stack</h2>
          <p className="text-lg text-gray-400">
            From frontend experiences to backend architecture, we execute each
            stage with performance and long-term scalability in mind.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)] hover:border-blue-500/30 transition-all duration-300 flex flex-col h-full group" key={service.title}>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed flex-1">{service.items}</p>
              <a className="inline-flex items-center text-blue-400 font-medium hover:text-blue-300 transition-colors mt-auto" href={profileLinks.email}>
                Get a quote for {service.title.split('/')[0].trim()} <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </article>
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}

export function PortfolioPage() {
  usePageMeta(
    `Portfolio | ${brand.name}`,
    'Public and private project portfolio across education tech, SaaS, operations, and white-label growth platforms.'
  )

  return (
    <PageShell shellClassName="page-portfolio">
      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-sm font-bold tracking-widest text-emerald-400 uppercase drop-shadow-md mb-6">Portfolio</p>
        <span className="inline-block text-6xl mb-8 drop-shadow-lg text-emerald-400" aria-hidden="true">
          ◈
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg mb-8">Project Portfolio</h1>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">
          Real products delivered across education, operations, product
          engineering, and private client engagements.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="inline-flex items-center justify-center bg-white text-black font-semibold py-3.5 px-8 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]" href={profileLinks.github} target="_blank" rel="noopener noreferrer">
            View GitHub Work
          </a>
          <a className="inline-flex items-center justify-center bg-white/10 text-white font-semibold py-3.5 px-8 rounded-full hover:bg-white/20 hover:scale-105 transition-all backdrop-blur-md border border-white/10" href={profileLinks.email}>
            Request Portfolio Walkthrough
          </a>
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Public Project Highlights</h2>
          <p className="text-lg text-gray-400">Selected work with visible deliverables and measurable outcomes.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <PortfolioCard item={item} key={item.name} />
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Team Engineering Work (@Jeron10)</h2>
          <p className="text-lg text-gray-400">
            Frontend projects sourced from{' '}
            <a className="text-purple-400 hover:text-purple-300 underline underline-offset-4" href={profileLinks.teamGithub} target="_blank" rel="noopener noreferrer">
              Jeron Roy S on GitHub
            </a>
            .
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamPortfolioItems.map((item) => (
            <PortfolioCard item={item} key={item.name} />
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-orange-400">Private Portfolio (NDA)</h2>
          <p className="text-lg text-gray-400">
            Confidential projects executed with private repositories, secure
            workflows, and milestone-based handover.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {privatePortfolioItems.map((item) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 hover:border-orange-500/30 transition-colors" key={item.name}>
              <p className="inline-block text-xs font-bold tracking-widest text-orange-400 bg-orange-400/10 py-1 px-3 rounded-full mb-4">{item.industry}</p>
              <h3 className="text-2xl font-bold text-white mb-4 blur-sm select-none">{item.name}</h3>
              <p className="text-gray-400">{item.note}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}

export function CaseStudiesPage() {
  usePageMeta(
    `Case Studies | ${brand.name}`,
    'Problem-solution-result case studies showing measurable results in performance, product workflows, and delivery quality.'
  )

  return (
    <PageShell shellClassName="page-case-studies">
      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-sm font-bold tracking-widest text-pink-400 uppercase drop-shadow-md mb-6">Case Studies</p>
        <span className="inline-block text-6xl mb-8 drop-shadow-lg text-pink-400" aria-hidden="true">
          ◎
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg mb-8">How We Solve Real Problems</h1>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">
          Strategy-led execution with clear problem-solution-result storytelling
          across multiple industries.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="inline-flex items-center justify-center bg-white text-black font-semibold py-3.5 px-8 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]" href={profileLinks.email}>
            Share Your Challenge
          </a>
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-8">
          {caseStudies.map((study) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 hover:border-pink-500/50 transition-colors group" key={study.client + study.result}>
              <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-pink-400 transition-colors">{study.client}</h3>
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
    </PageShell>
  )
}

export function AboutPage() {
  usePageMeta(
    `About | ${brand.name}`,
    'Meet the growth-focused engineering team delivering premium UI, scalable backend systems, and long-term product support.'
  )

  return (
    <PageShell shellClassName="page-about">
      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-sm font-bold tracking-widest text-purple-400 uppercase drop-shadow-md mb-6">About</p>
        <span className="inline-block text-6xl mb-8 drop-shadow-lg text-purple-400" aria-hidden="true">
          ▲
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg mb-8">About {brand.name}</h1>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">
          {brand.tagline} We are a growth-focused technology team building
          high-performance digital products with design, engineering, and
          measurable execution.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="inline-flex items-center justify-center bg-white text-black font-semibold py-3.5 px-8 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]" href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
          </a>
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Our Team</h2>
          <p className="text-lg text-gray-400">Cross-functional delivery across full stack engineering and frontend product builds.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <TeamMemberCard member={member} key={member.handle} />
          ))}
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Why Teams Work With Us</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item) => (
            <article className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center flex items-center justify-center min-h-[140px] text-gray-300 font-medium hover:bg-white/10 transition-colors" key={item}>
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
    `Blog | ${brand.name}`,
    'Technical insights on React, FastAPI, product architecture, performance optimization, and secure deployment.'
  )

  return (
    <PageShell shellClassName="page-blog">
      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-sm font-bold tracking-widest text-emerald-400 uppercase drop-shadow-md mb-6">Blog</p>
        <span className="inline-block text-6xl mb-8 drop-shadow-lg text-emerald-400" aria-hidden="true">
          ✦
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg mb-8">Insights & Technical Writing</h1>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">
          Practical engineering notes on frontend systems, backend APIs,
          security, and growth-focused execution.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="inline-flex items-center justify-center bg-white text-black font-semibold py-3.5 px-8 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]" href={profileLinks.email}>
            Request a Topic
          </a>
        </div>
      </Reveal>

      <Reveal className="max-w-4xl mx-auto px-6 py-24">
        <div className="flex flex-col gap-6">
          {blogTopics.map((topic) => (
            <article className="bg-[#13131a] p-8 rounded-3xl border border-white/10 hover:border-emerald-500/30 transition-colors group" key={topic}>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">{topic}</h3>
              <p className="text-gray-400 leading-relaxed">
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
