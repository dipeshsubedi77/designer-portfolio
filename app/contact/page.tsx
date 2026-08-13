'use client'

import { useState } from 'react'
import { PortfolioShell, SectionLabel } from '@/components/portfolio'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)

    const name = String(form.get('name') || '')
    const email = String(form.get('email') || '')
    const message = String(form.get('message') || '')

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    )

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )

    window.location.href =
      `mailto:dipeshfitness74@gmail.com?subject=${subject}&body=${body}`

    setSent(true)
  }

  return (
    <PortfolioShell>
      <main className="inner-page page-grid">

        <div className="inner-page-title">

          <SectionLabel number="01">
            Contact
          </SectionLabel>

          <h1>
            Let&apos;s talk
            <br />
            <em>soon.</em>
          </h1>

        </div>

        <p className="inner-page-intro">
          Have a project in mind, or just want to say hello?
          The best conversations start with a note.
        </p>

        <div className="inner-page-content">

          {sent ? (

            <p className="success-message">
              Thanks for reaching out. Your email client
              should now be open with the enquiry ready to send.
            </p>

          ) : (

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <label>
                Name

                <input
                  required
                  name="name"
                  placeholder="Your name"
                />
              </label>

              <label>
                Email

                <input
                  required
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                />
              </label>

              <label>
                Tell me a little about it

                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project..."
                />
              </label>

              <button
                className="submit-button"
                type="submit"
              >
                Send enquiry →
              </button>

            </form>

          )}

        </div>

      </main>
    </PortfolioShell>
  )
}