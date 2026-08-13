'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { randomUUID } from 'crypto'

import { auth } from '@/lib/auth'
import { db, designCollection, type Design, type DesignDocument } from '@/lib/db'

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

function toDesign(doc: DesignDocument): Design {
  return {
    id: doc._id,
    userId: doc.userId,
    title: doc.title,
    slug: doc.slug,
    category: doc.category,
    year: doc.year,
    description: doc.description,
    imageUrl: doc.imageUrl,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }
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

    const slug = createSlug(data.title)
    const id = randomUUID()
    const createdAt = new Date()

    const doc: DesignDocument = {
      _id: id,
      userId: session.user.id,
      title: data.title.trim(),
      slug,
      category: data.category.trim(),
      year: data.year.trim(),
      description: data.description.trim(),
      imageUrl: data.imageUrl.trim(),
      createdAt,
    }

    await db.collection<DesignDocument>(designCollection).insertOne(doc)

    revalidatePath('/')

    return {
      success: true as const,
      design: toDesign(doc),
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
    const docs = await db
      .collection<DesignDocument>(designCollection)
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    const designs: Design[] = docs.map(toDesign)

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

export async function getDesign(slug: string): Promise<Design | null> {
  try {
    const doc = await db
      .collection<DesignDocument>(designCollection)
      .findOne({ slug })

    if (!doc) return null
    return toDesign(doc)
  } catch (error) {
    console.error('GET DESIGN ERROR:', error)
    return null
  }
}
