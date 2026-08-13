'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { randomUUID } from 'crypto'
import { and, desc, eq } from 'drizzle-orm'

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

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export async function createDesign(data: DesignInput) {
  try {
    // Check logged-in user
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user) {
      return {
        success: false as const,
        error: 'You must be logged in.',
      }
    }

    // Validate form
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

    // Generate a unique slug from the title
    const baseSlug = slugify(data.title.trim())
    const slug = `${baseSlug}-${randomUUID().slice(0, 6)}`

    // Insert into PostgreSQL
    const [newDesign] = await db
      .insert(design)
      .values({
        id: randomUUID(),
        userId: session.user.id,
        title: data.title.trim(),
        slug,
        category: data.category.trim(),
        year: data.year.trim(),
        description: data.description.trim(),
        imageUrl: data.imageUrl.trim(),
      })
      .returning()

    // Refresh portfolio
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

export async function getDesigns() {
  try {
    const designs = await db
      .select()
      .from(design)
      .orderBy(desc(design.createdAt))

    return {
      success: true as const,
      designs,
    }
  } catch (error) {
    console.error('GET DESIGNS ERROR:', error)

    return {
      success: false as const,
      designs: [],
    }
  }
}

export async function deleteDesign(id: string) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user) {
      return {
        success: false as const,
        error: 'Unauthorized.',
      }
    }

    // Only delete if this design belongs to the logged-in user
    const deleted = await db
      .delete(design)
      .where(and(eq(design.id, id), eq(design.userId, session.user.id)))
      .returning({ id: design.id })

    if (deleted.length === 0) {
      return {
        success: false as const,
        error: 'Design not found or you do not have permission to delete it.',
      }
    }

    revalidatePath('/')

    return {
      success: true as const,
    }
  } catch (error) {
    console.error('DELETE DESIGN ERROR:', error)

    return {
      success: false as const,
      error: 'Failed to delete design.',
    }
  }
}