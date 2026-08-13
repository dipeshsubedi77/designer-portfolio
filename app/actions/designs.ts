'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { design } from '@/lib/db/schema'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { randomUUID } from 'crypto'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function createDesign(input: {
  title: string
  category: string
  year: string
  description: string
  imageUrl: string
}) {
  const userId = await getUserId()
  await db.insert(design).values({ id: randomUUID(), userId, ...input })
  revalidatePath('/admin')
  revalidatePath('/projects')
}
