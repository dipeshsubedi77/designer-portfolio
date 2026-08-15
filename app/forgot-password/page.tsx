'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '').trim()
    
    try {
      const result = await authClient.requestPasswordReset({
        email,
        redirectTo: '/reset-password',
      })
      
      if (result.error) {
        setError(result.error.message || 'Failed to request password reset.')
        return
      }
      
      setSuccess('If an account with that email exists, we sent a password reset link.')
    } catch (error) {
      console.error('Password reset request failed:', error)
      setError('Service unavailable. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card reveal-up">
        <Link href="/sign-in" className="back-link">← Back to sign in</Link>
        <p className="eyebrow">Dipeesh007. / Admin</p>
        <h1>Reset Password.</h1>
        <p className="lede">Enter your email and we will send you a reset link.</p>
        
        {success ? (
          <div style={{ marginTop: '2rem' }}>
            <p className="form-success" role="status" style={{ marginBottom: '1rem' }}>{success}</p>
            <p className="auth-switch"><Link href="/sign-in">Return to Sign In</Link></p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="auth-form">
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-dark" disabled={loading}>{loading ? 'Working…' : 'Send Reset Link'}</button>
          </form>
        )}
      </div>
    </main>
  )
}
