import { PortfolioShell, SectionLabel } from '@/components/portfolio'
import { ProjectsClient } from '@/components/projects-client'
import { getDesigns } from '@/app/actions/designs'

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() { 
  const result = await getDesigns()
  const designs = result.success ? result.designs : []

  return (
    <PortfolioShell>
      <main className="inner-page page-grid">
        <div className="inner-page-title">
          <SectionLabel number="01">Selected work</SectionLabel>
          <h1>Things I&apos;ve<br /><em>made.</em></h1>
        </div>
        <p className="inner-page-intro">
          A selection of identities, digital experiences and visual systems built with curious people.
        </p>
        <div className="inner-page-content">
          <ProjectsClient designs={designs} />
        </div>
      </main>
    </PortfolioShell>
  )
}
