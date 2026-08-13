'use client'

import { createDesign } from '@/app/actions/designs'
import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'

type Design = {
  id: string
  userId: string
  title: string
  category: string
  year: string
  description: string
  imageUrl: string
  createdAt: Date
}

export function AdminDashboard({
  userName,
}: {
  userName: string
}) {
  const [saved, setSaved] = useState<Design[]>([])
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    // IMPORTANT:
    // Save the form reference before await.
    const formElement = event.currentTarget

    setLoading(true)
    setStatus('Publishing...')

    const form = new FormData(formElement)

    const item = {
      title: String(form.get('title') || '').trim(),
      category: String(form.get('category') || '').trim(),
      year: String(form.get('year') || '').trim(),
      description: String(form.get('description') || '').trim(),
      imageUrl: String(form.get('imageUrl') || '').trim(),
    }

    try {
      const result = await createDesign(item)

      console.log('CREATE DESIGN RESULT:', result)

      // Database/action failed
      if (!result.success) {
        setStatus(
          result.error || 'Failed to publish design.'
        )
        return
      }

      // Database/action succeeded
      if (result.design) {
        setSaved((previous) => [
          result.design as Design,
          ...previous,
        ])
      }

      setStatus('Design published successfully.')

      // Reset the form safely
      formElement.reset()

    } catch (error) {
      console.error(
        'PUBLISH DESIGN ERROR:',
        error
      )

      setStatus(
        error instanceof Error
          ? error.message
          : 'Something went wrong while publishing.'
      )

    } finally {
      setLoading(false)
    }
  }

  async function signOut() {
    await authClient.signOut()
    window.location.href = '/'
  }

  return (
    <main className="admin-page">

      {/* HEADER */}
      <header className="admin-header">

        <Link
          href="/"
          className="wordmark"
        >
          Dipeesh007<span>.</span>
        </Link>

        <div className="admin-actions">

          <span>
            Hi, {userName}
          </span>

          <button
            type="button"
            className="text-button"
            onClick={signOut}
          >
            Sign out
          </button>

        </div>

      </header>


      {/* CONTENT */}
      <div className="admin-shell">

        {/* INTRO */}
        <div className="admin-intro reveal-up">

          <Link
            href="/"
            className="back-link"
          >
            ← Back to portfolio
          </Link>

          <p className="eyebrow">
            Studio control room
          </p>

          <h1>
            Add a new piece.
          </h1>

          <p className="lede">
            Publish a new project directly to your
            PostgreSQL database and make it
            available on the public portfolio.
          </p>

        </div>


        {/* FORM */}
        <form
          className="design-form reveal-up"
          onSubmit={onSubmit}
        >

          {/* TITLE */}
          <label>
            Project title

            <input
              name="title"
              type="text"
              placeholder="The project name"
              required
            />
          </label>


          {/* CATEGORY + YEAR */}
          <div className="form-grid">

            <label>
              Category

              <input
                name="category"
                type="text"
                placeholder="Identity / Digital"
                required
              />
            </label>


            <label>
              Year

              <input
                name="year"
                type="text"
                placeholder="2026"
                required
              />
            </label>

          </div>


          {/* IMAGE URL */}
          <label>
            Image URL

            <input
              name="imageUrl"
              type="url"
              placeholder="https://example.com/image.jpg"
              required
            />
          </label>


          {/* DESCRIPTION */}
          <label>
            Short description

            <textarea
              name="description"
              rows={4}
              placeholder="What makes this project matter?"
              required
            />
          </label>


          {/* STATUS */}
          {status && (
            <p
              className="form-success"
              role="status"
            >
              {status}
            </p>
          )}


          {/* SUBMIT */}
          <button
            type="submit"
            className="button button-dark"
            disabled={loading}
          >
            {loading
              ? 'Publishing...'
              : 'Publish design'}
          </button>

        </form>


        {/* CURRENT SESSION PREVIEW */}
        {saved.length > 0 && (
          <section className="admin-preview">

            <p className="eyebrow">
              Published this session
            </p>

            <div className="admin-design-list">

              {saved.map((item) => (
                <article
                  key={item.id}
                  className="admin-design-item"
                >

                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    onError={(event) => {
                      event.currentTarget.style.display =
                        'none'
                    }}
                  />

                  <div>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.category}
                      {' · '}
                      {item.year}
                    </p>

                    <p>
                      {item.description}
                    </p>

                  </div>

                </article>
              ))}

            </div>

          </section>
        )}


        {/* NOTE */}
        <section className="admin-note">

          <p className="eyebrow">
            Archive note
          </p>

          <p>
            Published projects are stored in your
            PostgreSQL database through Drizzle
            and Neon. The public portfolio must
            read the projects directly from the
            database.
          </p>

        </section>

      </div>

    </main>
  )
}