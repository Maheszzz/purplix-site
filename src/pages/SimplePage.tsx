import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'

type SimplePageProps = {
  title: string
  description: string
}

function SimplePage({ title, description }: SimplePageProps) {
  return (
    <PageShell>
      <Reveal className="max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-sm font-bold tracking-widest text-purple-400 uppercase drop-shadow-md mb-6">Page Scaffold</p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-lg mb-8">{title}</h1>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">{description}</p>
      </Reveal>
    </PageShell>
  )
}

export default SimplePage
