import Image from 'next/image'
import { notFound } from 'next/navigation'
import { PortfolioShell, SectionLabel } from '@/components/portfolio'
import { getProject, projects } from '@/lib/data'

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = getProject(slug); if (!project) notFound(); return <PortfolioShell><main className="inner-page page-grid"><div className="inner-page-title"><SectionLabel number="Work / {project.year}">{project.category}</SectionLabel><h1>{project.title}<span>.</span></h1></div><p className="inner-page-intro">{project.description}</p><div className="inner-page-content"><div className="project-detail-image"><Image src={project.image} alt={`${project.title} project artwork`} fill priority sizes="90vw" /></div><div className="detail-copy"><h2>Ideas that<br /><em>move.</em></h2><div><p>{project.description} This project was shaped through close collaboration, clear questions and a generous amount of making.</p><div className="detail-services">{project.services.map(service => <span key={service}>{service}</span>)}</div></div></div></div></main></PortfolioShell> }
