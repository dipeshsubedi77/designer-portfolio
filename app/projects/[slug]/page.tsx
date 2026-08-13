import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PortfolioShell, SectionLabel } from '@/components/portfolio'
import { getProject, projects } from '@/lib/data'
import { getDesign } from '@/app/actions/designs'

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export const runtime = 'nodejs'

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  // Try static project first
  const staticProject = getProject(slug)

  // If not a static project, try database design
  const design = staticProject ? null : await getDesign(slug)

  if (!staticProject && !design) notFound()

  if (staticProject) {
    return (
      <PortfolioShell>
        <main className="inner-page page-grid">
          <div className="inner-page-title">
            <SectionLabel number="Work / {staticProject.year}">
              {staticProject.category}
            </SectionLabel>
            <h1>
              {staticProject.title}
              <span>.</span>
            </h1>
          </div>
          <p className="inner-page-intro">{staticProject.description}</p>
          <div className="inner-page-content">
            <div className="project-detail-image">
              <Image
                src={staticProject.image}
                alt={`${staticProject.title} project artwork`}
                fill
                priority
                sizes="90vw"
              />
            </div>
            <div className="detail-copy">
              <h2>
                Ideas that
                <br />
                <em>move.</em>
              </h2>
              <div>
                <p>
                  {staticProject.description} This project was shaped through
                  close collaboration, clear questions and a generous amount of
                  making.
                </p>
                <div className="detail-services">
                  {staticProject.services.map((service) => (
                    <span key={service}>{service}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </PortfolioShell>
    )
  }

  return (
    <PortfolioShell>
      <main className="inner-page page-grid">
        <div className="inner-page-title">
          <SectionLabel number="Work / {design!.year}">
            {design!.category}
          </SectionLabel>
          <h1>
            {design!.title}
            <span>.</span>
          </h1>
        </div>
        <p className="inner-page-intro">{design!.description}</p>
        <div className="inner-page-content">
          <div className="project-detail-image">
            <img
              src={design!.imageUrl}
              alt={`${design!.title} project artwork`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="detail-copy">
            <h2>
              Ideas that
              <br />
              <em>move.</em>
            </h2>
            <div>
              <p>
                {design!.description} This project was shaped through close
                collaboration, clear questions and a generous amount of making.
              </p>
            </div>
          </div>
        </div>
      </main>
    </PortfolioShell>
  )
}
