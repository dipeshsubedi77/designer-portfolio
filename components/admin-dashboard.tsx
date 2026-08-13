'use client'
import {createDesign} from '@/app/actions/designs'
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

    setLoading(true)
    setStatus('Publishing...')

    const form = new FormData(event.currentTarget)

    const item = {
      title: String(form.get('title') || ''),
      category: String(form.get('category') || ''),
      year: String(form.get('year') || ''),
      description: String(form.get('description') || ''),
      imageUrl: String(form.get('imageUrl') || ''),
    }

    try {
      const result = await createDesign(item)

      console.log('CREATE DESIGN RESULT:', result)

      if (!result.success) {
        setStatus(
          result.error || 'Failed to publish design.'
        )
        return
      }

      if (result.design) {
        setSaved((previous) => [
          result.design as Design,
          ...previous,
        ])
      }

      setStatus('Design published successfully.')

      event.currentTarget.reset()
    } catch (error) {
      console.error('PUBLISH DESIGN ERROR:', error)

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
      <header className="admin-header">
        <Link href="/" className="wordmark">
          Dipeesh007<span>.</span>
        </Link>

        <div className="admin-actions">
          <span>Hi, {userName}</span>

          <button
            type="button"
            className="text-button"
            onClick={signOut}
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="admin-shell">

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
            Neon database and make it available
            on the public portfolio.
          </p>
        </div>

        <form
          className="design-form reveal-up"
          onSubmit={onSubmit}
        >
          <label>
            Project title

            <input
              name="title"
              placeholder="The project name"
              required
            />
          </label>

          <div className="form-grid">
            <label>
              Category

              <input
                name="category"
                placeholder="Identity / Digital"
                required
              />
            </label>

            <label>
              Year

              <input
                name="year"
                placeholder="2026"
                required
              />
            </label>
          </div>

          <label>
            Image URL

            <input
              name="imageUrl"
              type="url"
              placeholder="https://example.com/image.jpg"
              required
            />
          </label>

          <label>
            Short description

            <textarea
              name="description"
              rows={4}
              placeholder="What makes this project matter?"
              required
            />
          </label>

          {status && (
            <p
              className="form-success"
              role="status"
            >
              {status}
            </p>
          )}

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
                  />

                  <div>
                    <h3>{item.title}</h3>

                    <p>
                      {item.category}
                      {' · '}
                      {item.year}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="admin-note">
          <p className="eyebrow">
            Archive note
          </p>

          <p>
            Published projects are stored in your
            PostgreSQL database through Drizzle and
            Neon. The public portfolio reads directly
            from the database.
          </p>
        </section>

      </div>
    </main>
  )
}