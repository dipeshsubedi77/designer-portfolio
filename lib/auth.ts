import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { Resend } from 'resend'

import { db, client } from '@/lib/db'

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

const runtimeUrl = process.env.V0_RUNTIME_URL
const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
const vercelUrl = process.env.VERCEL_URL

const origins = [
  process.env.BETTER_AUTH_URL,
  'http://localhost:3000',
  runtimeUrl ? `https://${runtimeUrl}` : undefined,
  productionUrl ? `https://${productionUrl}` : undefined,
  vercelUrl ? `https://${vercelUrl}` : undefined,
].filter(Boolean) as string[]

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
    transaction: false,
  }),

  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({ user, url }) => {
      const from = process.env.RESEND_FROM_EMAIL
      if (!resend || !from) {
        console.warn(
          'Password reset email skipped: RESEND_API_KEY / RESEND_FROM_EMAIL not configured.'
        )
        return
      }
      await resend.emails.send({
        from,
        to: user.email,
        subject: 'Reset your password',
        html: `<p>Hi ${user.name || 'there'},</p><p>Click the link below to reset your password:</p><p><a href="${url}">${url}</a></p><p>This link expires shortly. If you did not request this, you can ignore this email.</p>`,
      })
    },
  },

  secret: process.env.BETTER_AUTH_SECRET,

  baseURL:
    process.env.BETTER_AUTH_URL ||
    (runtimeUrl ? `https://${runtimeUrl}` : undefined),

  trustedOrigins: origins,

  advanced: {
    defaultCookieAttributes:
      process.env.NODE_ENV === 'development'
        ? { sameSite: 'lax', secure: false }
        : undefined,
  },
})
