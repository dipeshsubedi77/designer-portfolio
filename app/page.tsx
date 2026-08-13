import {
  AboutPreview,
  ContactCta,
  Hero,
  PortfolioShell,
  ProcessPreview,
  ServicesPreview,
  WorkPreview,
} from '@/components/portfolio'

import { getDesigns } from '@/app/actions/designs'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const result = await getDesigns()

  const designs = result.success ? result.designs : []

  return (
    <PortfolioShell>
      <main>
        <Hero />

        <AboutPreview />

        <WorkPreview designs={designs} />

        <ServicesPreview />

        <ProcessPreview />

        <ContactCta />
      </main>
    </PortfolioShell>
  )
}