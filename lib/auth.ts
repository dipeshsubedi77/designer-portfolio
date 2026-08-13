import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'

import { db, client } from '@/lib/db'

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
      console.log('-------------------------------------------')
      console.log(`PASSWORD RESET REQUESTED FOR: ${user.email}`)
      console.log(`RESET URL: ${url}`)
      console.log('-------------------------------------------')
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
