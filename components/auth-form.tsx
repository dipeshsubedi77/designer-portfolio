'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '')
    const password = String(form.get('password') || '')
    const name = String(form.get('name') || '')
    const result = mode === 'sign-up'
      ? await authClient.signUp.email({ email, password, name })
      : await authClient.signIn.email({ email, password })
    setLoading(false)
    if (result.error) {
      setError(result.error.message || 'Something went wrong. Please try again.')
      return
    }
    router.push('/admin')
    router.refresh()
  }

  return (
    <main className="auth-page">
      <div className="auth-card reveal-up">
        <Link href="/" className="back-link">← Back to portfolio</Link>
        <p className="eyebrow">Dipeesh007. / Admin</p>
        <h1>{mode === 'sign-in' ? 'Welcome back.' : 'Create your admin account.'}</h1>
        <p className="lede">Manage your selected work and keep the studio archive moving.</p>
        <form onSubmit={onSubmit} className="auth-form">
          {mode === 'sign-up' && <label>Name<input name="name" required autoComplete="name" /></label>}
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Password<input name="password" type="password" minLength={8} required autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark" disabled={loading}>{loading ? 'Working…' : mode === 'sign-in' ? 'Sign in' : 'Create account'}</button>
        </form>
        <p className="auth-switch">{mode === 'sign-in' ? 'New here?' : 'Already have an account?'} <Link href={mode === 'sign-in' ? '/sign-up' : '/sign-in'}>{mode === 'sign-in' ? 'Create an account' : 'Sign in'}</Link></p>
      </div>
    </main>
  )
}
