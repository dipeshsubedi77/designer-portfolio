'use client'

import { createDesign, updateDesign, deleteDesign } from '@/app/actions/designs'
import { FormEvent, useState, useRef } from 'react'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'

type Design = {
  id: string
  userId: string
  title: string
  slug: string
  category: string
  year: string
  description: string
  imageUrl: string
  createdAt: Date
}

export function AdminDashboard({
  userName,
  initialDesigns = [],
}: {
  userName: string
  initialDesigns?: Design[]
}) {
  const [designs, setDesigns] = useState<Design[]>(initialDesigns)
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error'>('success')
  const [loading, setLoading] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  
  const formRef = useRef<HTMLFormElement>(null)

  const [formData, setFormData] = useState({
    title: '', category: '', year: '', description: '', imageUrl: ''
  })

  function setMessage(message: string, type: 'success' | 'error' = 'success') {
    setStatus(message)
    setStatusType(type)
  }

  function handleEdit(design: Design) {
    setEditingId(design.id)
    setFormData({
      title: design.title,
      category: design.category,
      year: design.year,
      description: design.description,
      imageUrl: design.imageUrl,
    })
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
    setMessage('')
  }

  function cancelEdit() {
    setEditingId(null)
    setFormData({ title: '', category: '', year: '', description: '', imageUrl: '' })
    setMessage('')
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this project?')) return
    setMessage('Deleting...')
    try {
      const result = await deleteDesign(id)
      if (result.success) {
        setDesigns(prev => prev.filter(d => d.id !== id))
        setMessage('Design deleted.')
        if (editingId === id) cancelEdit()
      } else {
        setMessage(result.error || 'Failed to delete.', 'error')
      }
    } catch (e) {
      setMessage('Error deleting.', 'error')
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setMessage(editingId ? 'Updating...' : 'Publishing...')

    const item = {
      title: formData.title.trim(),
      category: formData.category.trim(),
      year: formData.year.trim(),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim(),
    }

    try {
      if (editingId) {
        const result = await updateDesign(editingId, item)
        if (!result.success) {
          setMessage(result.error || 'Failed to update.', 'error')
          return
        }
        setDesigns(prev => prev.map(d => d.id === editingId ? { ...d, ...item } : d))
        setMessage('Design updated successfully.')
        cancelEdit()
      } else {
        const result = await createDesign(item)
        if (!result.success) {
          setMessage(result.error || 'Failed to publish.', 'error')
          return
        }
        if (result.design) {
          setDesigns(prev => [result.design as Design, ...prev])
        }
        setMessage('Design published successfully.')
        setFormData({ title: '', category: '', year: '', description: '', imageUrl: '' })
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong.', 'error')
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
          <button type="button" className="text-button" onClick={signOut}>
            Sign out
          </button>
        </div>
      </header>

      <div className="admin-shell">
        <div className="admin-intro reveal-up">
          <Link href="/" className="back-link">
            ← Back to portfolio
          </Link>
          <p className="eyebrow">Studio control room</p>
          <h1>{editingId ? 'Edit Project.' : 'Add a new piece.'}</h1>
          <p className="lede">
            Manage your projects directly from MongoDB and make them
            available on the public portfolio.
          </p>
        </div>

        <form className="design-form reveal-up" onSubmit={onSubmit} ref={formRef}>
          <label>
            Project title
            <input
              name="title"
              type="text"
              placeholder="The project name"
              required
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </label>

          <div className="form-grid">
            <label>
              Category
              <input
                name="category"
                type="text"
                placeholder="Identity / Digital"
                required
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
              />
            </label>
            <label>
              Year
              <input
                name="year"
                type="text"
                placeholder="2026"
                required
                value={formData.year}
                onChange={e => setFormData({ ...formData, year: e.target.value })}
              />
            </label>
          </div>

          <label>
            Image URL
            <input
              name="imageUrl"
              type="text"
              placeholder="https://example.com/image.jpg"
              required
              value={formData.imageUrl}
              onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
            />
          </label>

          <label>
            Short description
            <textarea
              name="description"
              rows={4}
              placeholder="What makes this project matter?"
              required
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </label>

          {status && (
            <p className={statusType === 'error' ? 'form-error' : 'form-success'} role="status">
              {status}
            </p>
          )}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="button button-dark" disabled={loading}>
              {loading ? (editingId ? 'Updating...' : 'Publishing...') : (editingId ? 'Update design' : 'Publish design')}
            </button>
            {editingId && (
              <button type="button" className="button" onClick={cancelEdit} disabled={loading} style={{ background: '#f5f5f5', color: '#111' }}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <section className="admin-preview" style={{ marginTop: '4rem' }}>
          <p className="eyebrow">All Projects ({designs.length})</p>
          <div className="admin-design-list">
            {designs.length === 0 && <p>No projects found.</p>}
            {designs.map((item) => (
              <article key={item.id} className="admin-design-item" style={{ position: 'relative' }}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.category} {' · '} {item.year}</p>
                  <p>{item.description}</p>
                </div>
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleEdit(item)} style={{ background: '#fff', border: '1px solid #ddd', padding: '0.25rem 0.5rem', cursor: 'pointer', fontSize: '0.8rem' }}>Edit</button>
                  <button onClick={() => handleDelete(item.id)} style={{ background: '#fff', border: '1px solid #ddd', color: 'red', padding: '0.25rem 0.5rem', cursor: 'pointer', fontSize: '0.8rem' }}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}