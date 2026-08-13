'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { randomUUID } from 'crypto'

import { auth } from '@/lib/auth'
import { getDb, designCollection, type Design, type DesignDocument } from '@/lib/db'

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

function normalizeImageUrl(url: string) {
  const trimmed = url.trim()
  if (!trimmed) return trimmed
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (trimmed.startsWith('//')) return `https:${trimmed}`
  return `https://${trimmed}`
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

async function verifyAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  
  const adminEmail = process.env.ADMIN_EMAIL
  
  if (!session?.user || !adminEmail || session.user.email.toLowerCase() !== adminEmail.toLowerCase()) {
    throw new Error('Unauthorized. Admin access required.')
  }
  
  return session
}

export async function createDesign(data: DesignInput) {
  try {
    const session = await verifyAdmin()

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

    const baseSlug = slugify(data.title.trim())
    const slug = `${baseSlug}-${randomUUID().slice(0, 6)}`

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
      imageUrl: normalizeImageUrl(data.imageUrl),
      createdAt,
      updatedAt: createdAt,
    }

    const db = await getDb()
    await db.collection<DesignDocument>(designCollection).insertOne(doc)
    revalidatePath('/')
    revalidatePath('/projects')

    return {
      success: true as const,
      design: toDesign(doc),
    }
  } catch (error) {
    console.error('CREATE DESIGN ERROR:', error)
    return {
      success: false as const,
      error: error instanceof Error ? error.message : 'Failed to publish design.',
    }
  }
}

export async function updateDesign(id: string, data: DesignInput) {
  try {
    await verifyAdmin()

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

    const updateDoc = {
      $set: {
        title: data.title.trim(),
        category: data.category.trim(),
        year: data.year.trim(),
        description: data.description.trim(),
        imageUrl: normalizeImageUrl(data.imageUrl),
        updatedAt: new Date(),
      }
    }

    const db = await getDb()
    const result = await db.collection<DesignDocument>(designCollection).updateOne(
      { _id: id },
      updateDoc
    )

    if (result.matchedCount === 0) {
      return {
        success: false as const,
        error: 'Design not found.',
      }
    }

    revalidatePath('/')
    revalidatePath('/projects')

    return {
      success: true as const,
    }
  } catch (error) {
    console.error('UPDATE DESIGN ERROR:', error)
    return {
      success: false as const,
      error: error instanceof Error ? error.message : 'Failed to update design.',
    }
  }
}

export async function getDesigns() {
  try {
    const db = await getDb()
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
    const db = await getDb()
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

export async function deleteDesign(id: string) {
  try {
    await verifyAdmin()

    const db = await getDb()
    const result = await db
      .collection<DesignDocument>(designCollection)
      .deleteOne({ _id: id })

    if (result.deletedCount === 0) {
      return {
        success: false as const,
        error: 'Design not found.',
      }
    }

    revalidatePath('/')
    revalidatePath('/projects')

    return {
      success: true as const,
    }
  } catch (error) {
    console.error('DELETE DESIGN ERROR:', error)
    return {
      success: false as const,
      error: error instanceof Error ? error.message : 'Failed to delete design.',
    }
  }
}
