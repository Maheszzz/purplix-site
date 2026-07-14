type TeamMember = {
  name: string
  handle: string
  role: string
  location: string
  bio: string
  github: string
  avatarUrl: string
  skills: string[]
}

type TeamMemberCardProps = {
  member: TeamMember
}

function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <article className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 flex flex-col h-full hover:bg-white/10 transition-colors duration-300">
      <div className="flex items-center gap-6 mb-6 pb-6 border-b border-white/10">
        <img
          src={member.avatarUrl}
          alt={`${member.name} profile`}
          className="w-20 h-20 rounded-full object-cover border-2 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
          loading="lazy"
        />
        <div>
          <p className="inline-block text-xs font-bold tracking-widest text-purple-400 bg-purple-400/10 py-1 px-3 rounded-full mb-2">{member.role}</p>
          <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
          <p className="text-sm font-medium text-gray-500 flex items-center gap-1">
            <span className="text-gray-400">📍</span> {member.location}
          </p>
        </div>
      </div>
      <p className="text-gray-300 mb-6 flex-1 leading-relaxed">{member.bio}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {member.skills.map((skill) => (
          <span className="text-xs font-medium text-gray-400 bg-black/20 border border-white/5 py-1 px-2.5 rounded-md" key={skill}>{skill}</span>
        ))}
      </div>
      <a
        className="inline-flex items-center justify-center w-full bg-[#0b0b0f] text-gray-300 font-medium py-3 rounded-xl hover:text-white hover:bg-black transition-colors border border-white/5"
        href={member.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        @{member.handle} on GitHub →
      </a>
    </article>
  )
}

export default TeamMemberCard
