import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'

type SimplePageProps = {
  title: string
  description: string
}

function SimplePage({ title, description }: SimplePageProps) {
  return (
    <PageShell>
      <Reveal className="simple-page">
        <p className="eyebrow">Page Scaffold</p>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </Reveal>
    </PageShell>
  )
}

export default SimplePage
