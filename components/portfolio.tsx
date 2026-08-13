'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'
import {
  FaBehance,
  FaFacebookF,
  FaInstagram,
} from 'react-icons/fa6'
import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

import {
  services,
  process,
  profile,
  type Project,
} from '@/lib/data'


/* =========================
   DATABASE DESIGN TYPE
========================= */

export type DatabaseDesign = {
  id: string
  userId: string
  title: string
  category: string
  year: string
  description: string
  imageUrl: string
  createdAt: Date
}


/* =========================
   NAVIGATION
========================= */

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-nav">

      <Link
        href="/"
        className="wordmark"
        onClick={() => setOpen(false)}
      >
        DIPEESH<span>007.</span>
      </Link>

      <button
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      <nav
        className={
          open
            ? 'nav-links is-open'
            : 'nav-links'
        }
      >
        <Link
          href="/projects"
          onClick={() => setOpen(false)}
        >
          Work
        </Link>

        <Link
          href="/about"
          onClick={() => setOpen(false)}
        >
          About
        </Link>

        <Link
          href="/services"
          onClick={() => setOpen(false)}
        >
          Services
        </Link>

        <Link
          href="/contact"
          onClick={() => setOpen(false)}
        >
          Contact <ArrowUpRight size={12} />
        </Link>
      </nav>

    </header>
  )
}


/* =========================
   BACK BUTTON
========================= */

export function BackButton() {
  const router = useRouter()
  const pathname = usePathname()

  if (pathname === '/') return null

  return (
    <button
      type="button"
      className="back-button"
      onClick={() => router.back()}
      aria-label="Go back to the previous page"
    >
      ← <span>Back</span>
    </button>
  )
}


/* =========================
   SECTION LABEL
========================= */

export function SectionLabel({
  children,
  number,
}: {
  children: React.ReactNode
  number?: string
}) {
  return (
    <div className="section-label">
      <span>{number ?? '—'}</span>
      <span>{children}</span>
    </div>
  )
}


/* =========================
   OLD / STATIC PROJECT CARD
========================= */

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project
  index?: number
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project-card project-${index + 1}`}
    >

      <div className="project-image">

        <Image
          src={project.image}
          alt={`${project.title} project artwork`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <span className="project-index">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="project-arrow">
          <ArrowUpRight size={20} />
        </span>

      </div>

      <div className="project-meta">

        <div>
          <h3>{project.title}</h3>
          <p>{project.category}</p>
        </div>

        <span>{project.year}</span>

      </div>

    </Link>
  )
}


/* =========================
   HERO
========================= */

export function Hero() {
  return (
    <section className="hero page-grid">

      <div className="hero-kicker">
        Independent visual designer
        <br />
        for brands with a point of view.
      </div>

      <div className="hero-title">
        <h1>
          I DESIGN
          <br />
          <em>visual</em>
          <br />
          experiences<span>.</span>
        </h1>
      </div>

      <div className="hero-image">
        <Image
          src="/hero-portrait.png"
          alt="Portrait of Dipeesh007, visual designer"
          fill
          priority
          sizes="(max-width: 768px) 80vw, 42vw"
        />
      </div>

      <div className="hero-side">

        <span>
          That people
          <br />
          <em>remember.</em>
        </span>

        <div className="hero-rule" />

        <span className="hero-services">
          Brand / Digital / Motion
        </span>

        <div
          className="hero-socials"
          aria-label="Social links"
        >

          <Link
            href="https://www.behance.net/dipeesh007"
            target="_blank"
            rel="noreferrer"
            className="hero-social"
            aria-label="Behance — @dipeesh007"
          >
            <FaBehance
              size={15}
              aria-hidden="true"
            />

            <span>
              Behance · @dipeesh007
            </span>
          </Link>

          <Link
            href="https://www.facebook.com/dipeesh077"
            target="_blank"
            rel="noreferrer"
            className="hero-social"
            aria-label="Facebook — @dipeesh077"
          >
            <FaFacebookF
              size={15}
              aria-hidden="true"
            />

            <span>
              Facebook · @dipeesh077
            </span>
          </Link>

          <Link
            href="https://www.instagram.com/dipeesh077"
            target="_blank"
            rel="noreferrer"
            className="hero-social"
            aria-label="Instagram — @dipeesh077"
          >
            <FaInstagram
              size={15}
              aria-hidden="true"
            />

            <span>
              Instagram · @dipeesh077
            </span>
          </Link>

        </div>
      </div>

      <Link
        href="/projects"
        className="hero-cta"
      >
        View my work
        <ArrowDownRight size={18} />
      </Link>

      <div className="scroll-note">
        Scroll to explore
        <ArrowDownRight size={14} />
      </div>

    </section>
  )
}


/* =========================
   ABOUT
========================= */

export function AboutPreview() {
  return (
    <section
      className="section page-grid about-preview"
      id="about"
    >

      <SectionLabel number="01">
        About me
      </SectionLabel>

      <div className="about-statement">
        <h2>
          Design is not
          <br />
          just what it looks like.
          <br />
          <em>It&apos;s how it works.</em>
        </h2>
      </div>

      <div className="about-copy">

        <p>
          I&apos;m a multidisciplinary designer
          focused on branding, digital
          experiences and visual storytelling.
        </p>

        <p>
          I believe in design that connects,
          communicates and creates impact.
        </p>

        <Link
          href="/about"
          className="text-link"
        >
          More about me
          <ArrowUpRight size={14} />
        </Link>

      </div>

      <div className="capability-list">

        {[
          'Identity',
          'Digital',
          'Direction',
        ].map((item, i) => (
          <div
            key={item}
            className="capability"
          >
            <span>
              0{i + 1}
            </span>

            <strong>
              {item}
            </strong>

            <ArrowUpRight size={16} />
          </div>
        ))}

      </div>

    </section>
  )
}


/* =========================
   DATABASE WORK PREVIEW
========================= */

export function WorkPreview({
  designs,
}: {
  designs: DatabaseDesign[]
}) {
  return (
    <section
      className="section work-section"
      id="work"
    >

      <div className="page-grid">

        <SectionLabel number="02">
          Selected work
        </SectionLabel>

        <div className="work-heading">

          <h2>
            Making ideas
            <br />
            <em>visible.</em>
          </h2>

          <Link
            href="/projects"
            className="text-link"
          >
            View all projects
            <ArrowUpRight size={14} />
          </Link>

        </div>

      </div>


      <div className="project-grid">

        {designs.length > 0 ? (
          designs.map((project, index) => (

            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={`project-card project-${index + 1}`}
            >

              <div className="project-image">

                <img
                  src={project.imageUrl}
                  alt={`${project.title} project artwork`}
                />

                <span className="project-index">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="project-arrow">
                  <ArrowUpRight size={20} />
                </span>

              </div>


              <div className="project-meta">

                <div>

                  <h3>
                    {project.title}
                  </h3>

                  <p>
                    {project.category}
                  </p>

                </div>

                <span>
                  {project.year}
                </span>

              </div>

            </Link>

          ))
        ) : (
          <div className="project-empty">
            <p>No projects published yet.</p>
          </div>
        )}

      </div>

    </section>
  )
}


/* =========================
   SERVICES
========================= */

export function ServicesPreview() {
  return (
    <section
      className="section page-grid services-section"
      id="services"
    >

      <SectionLabel number="03">
        Capabilities
      </SectionLabel>

      <div className="services-intro">

        <h2>
          From first thought
          <br />
          to final <em>form.</em>
        </h2>

        <p>
          Every project starts with a question.
          The answer is a visual system that
          earns attention and holds it.
        </p>

      </div>

      <div className="services-list">

        {services.map((service, i) => (
          <div
            className="service-row"
            key={service}
          >

            <span>
              0{i + 1}
            </span>

            <strong>
              {service}
            </strong>

            <ArrowUpRight size={17} />

          </div>
        ))}

      </div>

    </section>
  )
}


/* =========================
   PROCESS
========================= */

export function ProcessPreview() {
  return (
    <section className="section process-section">

      <div className="page-grid">

        <SectionLabel number="04">
          The process
        </SectionLabel>

        <div className="process-heading">

          <h2>
            Good work is a
            <br />
            <em>conversation.</em>
          </h2>

        </div>

        <div className="process-list">

          {process.map(
            ([number, title, copy]) => (
              <div
                className="process-item"
                key={number}
              >

                <span>{number}</span>

                <h3>
                  {title}
                </h3>

                <p>
                  {copy}
                </p>

              </div>
            )
          )}

        </div>

      </div>

    </section>
  )
}


/* =========================
   CONTACT
========================= */

export function ContactCta() {
  return (
    <section className="contact-cta page-grid">

      <div className="section-label">
        <span>05</span>
        <span>Have a project?</span>
      </div>

      <h2>
        Let&apos;s make something
        <br />
        <em>worth remembering.</em>
      </h2>

      <Link
        href="/contact"
        className="round-link"
      >
        Start a conversation
        <ArrowUpRight size={20} />
      </Link>

    </section>
  )
}


/* =========================
   FOOTER
========================= */

export function Footer() {
  return (
    <footer className="footer page-grid">

      <div>

        <Link
          href="/"
          className="wordmark"
        >
          DIPEESH<span>007.</span>
        </Link>

        <p>
          {profile.location}
        </p>

      </div>


      <div className="footer-links">

        <a href="mailto:dipeshfitness74@gmail.com">
          Email ↗
        </a>

        <a
          href="https://www.instagram.com/dipeesh077"
          target="_blank"
          rel="noreferrer"
        >
          Instagram ↗
        </a>

        <a
          href="https://www.behance.net/dipeesh007"
          target="_blank"
          rel="noreferrer"
        >
          Behance ↗
        </a>

      </div>


      <small>
        © {new Date().getFullYear()} Dipeesh007.
        All rights reserved.
      </small>

    </footer>
  )
}


/* =========================
   SOCIAL RAIL
========================= */

export function SocialRail() {
  const socials = [
    {
      label: 'Behance',
      href: 'https://www.behance.net/dipeesh007',
      icon: FaBehance,
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/dipeesh077',
      icon: FaFacebookF,
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/dipeesh077',
      icon: FaInstagram,
    },
  ]

  return (
    <aside
      className="social-rail"
      aria-label="Social links"
    >

      {socials.map(
        ({
          label,
          href,
          icon: Icon,
        }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="social-link"
          >

            <Icon
              size={15}
              aria-hidden="true"
            />

            <span>
              {label}
            </span>

          </Link>
        )
      )}

    </aside>
  )
}


/* =========================
   PORTFOLIO SHELL
========================= */

export function PortfolioShell({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <SiteNav />
      <BackButton />
      {children}
      <Footer />
    </>
  )
}