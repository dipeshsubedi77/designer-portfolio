import { betterAuth } from 'better-auth'
import { Pool } from 'pg'

const runtimeUrl = process.env.V0_RUNTIME_URL
const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
const vercelUrl = process.env.VERCEL_URL

const origins = [
  process.env.BETTER_AUTH_URL,
  runtimeUrl ? `https://${runtimeUrl}` : undefined,
  productionUrl ? `https://${productionUrl}` : undefined,
  vercelUrl ? `https://${vercelUrl}` : undefined,
].filter(Boolean) as string[]

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),

  emailAndPassword: {
    enabled: true,
  },

  secret: process.env.BETTER_AUTH_SECRET,

  baseURL:
    process.env.BETTER_AUTH_URL ||
    (runtimeUrl
      ? `https://${runtimeUrl}`
      : undefined),

  trustedOrigins: origins,

  advanced: {
    defaultCookieAttributes:
      process.env.NODE_ENV === 'development'
        ? {
            sameSite: 'none',
            secure: true,
          }
        : undefined,
  },
})