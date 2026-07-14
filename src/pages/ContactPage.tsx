import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'
import usePageMeta from '../hooks/usePageMeta'
import TeamMemberCard from '../components/TeamMemberCard'
import { brand, profileLinks, teamMembers } from '../data/siteContent'

function ContactPage() {
  usePageMeta(`Contact | ${brand.name}`, brand.siteDescription)

  return (
    <PageShell>
      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-sm font-bold tracking-widest text-purple-400 uppercase drop-shadow-md mb-6">Let&apos;s Connect</p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg mb-8">Start Your Next Project</h1>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">
          Reach {brand.name} for full stack, frontend, backend, and growth-focused
          product delivery.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="inline-flex items-center justify-center bg-white text-black font-semibold py-3.5 px-8 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]" href={profileLinks.email}>
            Email PURPLIX
          </a>
          <a
            className="inline-flex items-center justify-center bg-white/10 text-white font-semibold py-3.5 px-8 rounded-full hover:bg-white/20 hover:scale-105 transition-all backdrop-blur-md border border-white/10"
            href="https://wa.me/919790341157"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Support
          </a>
          <a
            className="inline-flex items-center justify-center bg-transparent text-gray-300 font-semibold py-3.5 px-8 rounded-full hover:text-white transition-all underline decoration-white/30 hover:decoration-white"
            href={profileLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>

      <Reveal className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Team GitHub Profiles</h2>
          <p className="text-lg text-gray-400">Review live repositories from our core engineering team.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <TeamMemberCard member={member} key={member.handle} />
          ))}
        </div>
      </Reveal>
    </PageShell>
  )
}

export default ContactPage
