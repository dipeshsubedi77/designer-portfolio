'use server'

import { headers } from 'next/headers'
import { auth } from '@/lib/auth'

export async function checkAdminAccess() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  const adminEmail = process.env.ADMIN_EMAIL

  if (!session?.user) {
    return { isAdmin: false as const, error: 'You must be signed in.' }
  }

  if (!adminEmail) {
    return { isAdmin: false as const, error: 'Admin email is not configured on the server.' }
  }

  if (session.user.email.toLowerCase() !== adminEmail.toLowerCase()) {
    return {
      isAdmin: false as const,
      error: `This account (${session.user.email}) is not authorized. Sign in with ${adminEmail}.`,
    }
  }

  return { isAdmin: true as const }
}

export async function validateAdminEmail(email: string) {
  const adminEmail = process.env.ADMIN_EMAIL?.trim()

  if (!adminEmail) {
    return {
      valid: false as const,
      error: 'Admin email is not configured on the server.',
    }
  }

  if (email.trim().toLowerCase() !== adminEmail.toLowerCase()) {
    return {
      valid: false as const,
      error: `Only ${adminEmail} can access the admin panel. Update ADMIN_EMAIL in .env.local if this is your email.`,
    }
  }

  return { valid: true as const }
}
