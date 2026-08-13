'use client'

import { FormEvent, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [tokenError, setTokenError] = useState(false)

  // Better-auth automatically extracts the token from the URL in its resetPassword method.
  // We don't need to manually pass it, it uses window.location.search or the hash.

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    
    const form = new FormData(event.currentTarget)
    const newPassword = String(form.get('password') || '')
    
    try {
      const result = await authClient.resetPassword({
        newPassword,
      })
      
      if (result.error) {
        setError(result.error.message || 'Failed to reset password.')
        return
      }
      
      router.push('/sign-in')
      router.refresh()
    } catch (error) {
      console.error('Password reset failed:', error)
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
        <h1>Create new password.</h1>
        <p className="lede">Enter your new password below.</p>
        
        {tokenError ? (
          <div style={{ marginTop: '2rem' }}>
            <p className="form-error" role="alert" style={{ marginBottom: '1rem' }}>Invalid or expired reset link.</p>
            <p className="auth-switch"><Link href="/forgot-password">Request a new link</Link></p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="auth-form">
            <label>New Password<input name="password" type="password" minLength={8} required autoComplete="new-password" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-dark" disabled={loading}>{loading ? 'Working…' : 'Reset Password'}</button>
          </form>
        )}
      </div>
    </main>
  )
}
