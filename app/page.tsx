import { AboutPreview, ContactCta, Hero, PortfolioShell, ProcessPreview, ServicesPreview, WorkPreview } from '@/components/portfolio'

export default function Page() {
  return <PortfolioShell><main><Hero /><AboutPreview /><WorkPreview /><ServicesPreview /><ProcessPreview /><ContactCta /></main></PortfolioShell>
}
