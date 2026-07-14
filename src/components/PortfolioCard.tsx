export type PortfolioItem = {
  name: string
  industry: string
  result: string
  note: string
  image?: string
  repoUrl?: string
  author?: string
  tech?: string[]
}

type PortfolioCardProps = {
  item: PortfolioItem
}

function PortfolioCard({ item }: PortfolioCardProps) {
  const media = item.image ? (
    <img
      src={item.image}
      alt={`${item.name} preview`}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      loading="lazy"
    />
  ) : (
    <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#13131a] to-[#0b0b0f] text-center p-6 border-b border-white/5">
      <span className="text-xl font-bold text-white mb-2">{item.name}</span>
      <small className="text-sm font-medium text-purple-400">{item.tech?.join(' · ') ?? 'Open Source Project'}</small>
    </div>
  )

  return (
    <article className="group bg-[#13131a] flex flex-col rounded-3xl border border-white/10 overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(124,58,237,0.15)] hover:border-purple-500/30 transition-all duration-300">
      <div className="relative w-full aspect-video overflow-hidden bg-black/50">
        {media}
        <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] to-transparent opacity-80" aria-hidden="true" />
      </div>
      <div className="p-8 flex-1 flex flex-col relative z-10 -mt-6">
        <div className="flex justify-between items-end mb-4">
          <p className="inline-block text-xs font-bold tracking-widest text-blue-400 bg-blue-400/10 py-1 px-3 rounded-full">{item.industry}</p>
          {item.author ? <p className="text-xs font-medium text-gray-400">By {item.author}</p> : null}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">{item.name}</h3>
        <p className="text-gray-400 mb-6 flex-1 leading-relaxed">{item.note}</p>
        {item.tech ? (
          <div className="flex flex-wrap gap-2 mb-6">
            {item.tech.map((stack) => (
              <span className="text-xs font-medium text-gray-300 bg-white/5 border border-white/10 py-1 px-2.5 rounded-md" key={stack}>{stack}</span>
            ))}
          </div>
        ) : null}
        <strong className="block text-emerald-400 font-semibold mb-4">{item.result}</strong>
        {item.repoUrl ? (
          <a
            className="inline-flex items-center text-purple-400 font-medium hover:text-purple-300 transition-colors mt-auto"
            href={item.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </a>
        ) : null}
      </div>
    </article>
  )
}

export default PortfolioCard
