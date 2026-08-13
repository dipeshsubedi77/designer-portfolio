import { ArrowUpRight } from 'lucide-react'
import { PortfolioShell, SectionLabel } from '@/components/portfolio'

export default function AboutPage() {
  return (
    <PortfolioShell>
      <main className="inner-page page-grid">

        <div className="inner-page-title">
          <SectionLabel number="01">
            About me
          </SectionLabel>

          <h1>
            Make it
            <br />
            <em>matter.</em>
          </h1>
        </div>

        <p className="inner-page-intro">
          I&apos;m Dipeesh, an independent Graphic Designer
          from Nepal working across identity, digital,
          motion and visual storytelling.
        </p>

        <div className="inner-page-content">

          <div className="detail-copy">

            <h2>
              Design should
              <br />
              <em>leave a mark.</em>
            </h2>

            <div>

              <p>
                I&apos;m a graphic designer focused on turning
                ideas into visual experiences that feel clear,
                meaningful and memorable. I enjoy working with
                typography, composition, color and motion to
                create work with a strong visual point of view.
              </p>

              <p>
                My practice moves across brand identity,
                digital design, social media, motion graphics
                and visual communication. I&apos;m interested in
                finding the balance between creativity and
                purpose — making things look good while making
                sure they communicate something real.
              </p>

              <p>
                Alongside design, I&apos;m studying BSc CSIT and
                exploring the relationship between design and
                technology. This allows me to approach creative
                problems from both a visual and technical
                perspective.
              </p>

              <p>
                I&apos;m always learning, experimenting and looking
                for better ways to turn simple ideas into work
                that people can connect with and remember.
              </p>

              <a
                className="text-link"
                href="mailto:hello@dipeesh007.studio"
              >
                Say hello <ArrowUpRight size={14} />
              </a>

            </div>

          </div>

        </div>

      </main>
    </PortfolioShell>
  )
}