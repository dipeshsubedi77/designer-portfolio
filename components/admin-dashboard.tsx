'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'
import { createDesign } from '@/app/actions/designs'

const STORAGE_KEY = 'dipeesh-admin-designs'

type Design = { title: string; category: string; year: string; description: string; imageUrl: string }

export function AdminDashboard({ userName }: { userName: string }) {
  const [saved, setSaved] = useState<Design[]>([])
  const [status, setStatus] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const item = {
      title: String(form.get('title') || ''),
      category: String(form.get('category') || ''),
      year: String(form.get('year') || ''),
      description: String(form.get('description') || ''),
      imageUrl: String(form.get('imageUrl') || ''),
    }
    await createDesign(item)
    const next = [item, ...saved]
    setSaved(next)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setStatus('Design added to the archive.')
    event.currentTarget.reset()
  }

  async function signOut() {
    await authClient.signOut()
    window.location.href = '/'
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <Link href="/" className="wordmark">Dipeesh007<span>.</span></Link>
        <div className="admin-actions"><span>Hi, {userName}</span><button className="text-button" onClick={signOut}>Sign out</button></div>
      </header>
      <div className="admin-shell">
        <div className="admin-intro reveal-up"><Link href="/" className="back-link">← Back to portfolio</Link><p className="eyebrow">Studio control room</p><h1>Add a new piece.</h1><p className="lede">Keep the public archive fresh. This form writes to Neon and mirrors the latest additions in this browser.</p></div>
        <form className="design-form reveal-up" onSubmit={onSubmit}>
          <label>Project title<input name="title" placeholder="The project name" required /></label>
          <div className="form-grid"><label>Category<input name="category" placeholder="Identity / Digital" required /></label><label>Year<input name="year" placeholder="2026" required /></label></div>
          <label>Image URL<input name="imageUrl" type="url" placeholder="https://…" required /></label>
          <label>Short description<textarea name="description" rows={4} placeholder="What makes this project matter?" required /></label>
          {status && <p className="form-success" role="status">{status}</p>}
          <button className="button button-dark">Publish design</button>
        </form>
        <section className="admin-note"><p className="eyebrow">Archive note</p><p>Image files can be connected to Blob storage later. For now, paste a hosted image URL and use the portfolio as your living index.</p></section>
      </div>
    </main>
  )
}
