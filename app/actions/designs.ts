'use server'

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

    // Insert into PostgreSQL
    const [newDesign] = await db
      .insert(design)
      .values({
        id: randomUUID(),
        userId: session.user.id,
        title: data.title.trim(),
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

    await db
      .delete(design)
      .where(eq(design.id, id))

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