import { ArrowUpRight } from 'lucide-react'
import { PortfolioShell, SectionLabel } from '@/components/portfolio'
import { services } from '@/lib/data'

export default function ServicesPage() { return <PortfolioShell><main className="inner-page page-grid"><div className="inner-page-title"><SectionLabel number="01">Capabilities</SectionLabel><h1>Ways of<br /><em>working.</em></h1></div><p className="inner-page-intro">A flexible practice for building distinct brands and meaningful digital experiences.</p><div className="inner-page-content services-list">{services.map((service, i) => <div className="service-row" key={service}><span>0{i + 1}</span><strong>{service}</strong><ArrowUpRight size={17} /></div>)}</div></main></PortfolioShell> }
