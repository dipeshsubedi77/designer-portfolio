'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'
import { checkAdminAccess, validateAdminEmail } from '@/app/actions/auth'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    const name = String(form.get('name') ?? '').trim()

    try {
      if (mode === 'sign-up') {
        const emailCheck = await validateAdminEmail(email)
        if (!emailCheck.valid) {
          setError(emailCheck.error)
          return
        }
      }

      const result = mode === 'sign-up'
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password })

      if (result.error) {
        setError(result.error.message || (mode === 'sign-up' ? 'Could not create this account.' : 'Invalid email or password.'))
        return
      }

      const adminCheck = await checkAdminAccess()
      if (!adminCheck.isAdmin) {
        await authClient.signOut()
        setError(adminCheck.error || 'This account does not have admin access.')
        return
      }

      router.push('/admin')
      router.refresh()
    } catch (error) {
      console.error('Authentication request failed:', error)
      setError('The authentication service is unavailable. Please try again in a moment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card reveal-up">
        <Link href="/" className="back-link">← Back to portfolio</Link>
        <p className="eyebrow">Dipeesh007. / Admin</p>
        <h1>{mode === 'sign-in' ? 'Welcome back.' : 'Create your admin account.'}</h1>
        <p className="lede">
          {mode === 'sign-up'
            ? 'Create the admin account using the email set in ADMIN_EMAIL (.env.local).'
            : 'Sign in with your admin email to publish and manage projects.'}
        </p>
        <form onSubmit={onSubmit} className="auth-form">
          {mode === 'sign-up' && <label>Name<input name="name" required autoComplete="name" /></label>}
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span>Password</span>
              {mode === 'sign-in' && (
                <Link href="/forgot-password" style={{ fontSize: '0.85rem', color: 'inherit', opacity: 0.7, textDecoration: 'none' }}>
                  Forgot password?
                </Link>
              )}
            </div>
            <input name="password" type="password" minLength={8} required autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark" disabled={loading}>{loading ? 'Working…' : mode === 'sign-in' ? 'Sign in' : 'Create account'}</button>
        </form>
        <p className="auth-switch">{mode === 'sign-in' ? 'New here?' : 'Already have an account?'} <Link href={mode === 'sign-in' ? '/sign-up' : '/sign-in'}>{mode === 'sign-in' ? 'Create an account' : 'Sign in'}</Link></p>
      </div>
    </main>
  )
}
