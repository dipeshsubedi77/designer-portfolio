import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { randomUUID } from 'crypto'
import { desc, eq } from 'drizzle-orm'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { design } from '@/lib/db/schema'

type DesignInput = {
  title: string
  category: string
  year: string
  description: string
  imageUrl: string
}

function createSlug(title: string) {
  return `${title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')}-${randomUUID().slice(0, 8)}`
}

export async function createDesign(data: DesignInput) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user) {
      return {
        success: false as const,
        error: 'You must be logged in.',
      }
    }

    if (
      !data.title.trim() ||
      !data.category.trim() ||
      !data.year.trim() ||
      !data.description.trim() ||
      !data.imageUrl.trim()
    ) {
      return {
        success: false as const,
        error: 'All fields are required.',
      }
    }

    const [newDesign] = await db
      .insert(design)
      .values({
        id: randomUUID(),
        userId: session.user.id,
        title: data.title.trim(),
        slug: createSlug(data.title),
        category: data.category.trim(),
        year: data.year.trim(),
        description: data.description.trim(),
        imageUrl: data.imageUrl.trim(),
      })
      .returning()

    revalidatePath('/')

    return {
      success: true as const,
      design: newDesign,
    }
  } catch (error) {
    console.error('CREATE DESIGN ERROR:', error)

    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : 'Failed to publish design.',
    }
  }
}
