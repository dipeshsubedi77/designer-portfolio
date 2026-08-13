import { PortfolioShell, ProjectCard, SectionLabel } from '@/components/portfolio'
import { projects } from '@/lib/data'

export default function ProjectsPage() { return <PortfolioShell><main className="inner-page page-grid"><div className="inner-page-title"><SectionLabel number="01">Selected work</SectionLabel><h1>Things I&apos;ve<br /><em>made.</em></h1></div><p className="inner-page-intro">A selection of identities, digital experiences and visual systems built with curious people.</p><div className="inner-page-content"><div className="project-grid">{projects.map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}</div></div></main></PortfolioShell> }
