export const designCollection = 'designs'

export interface DesignDocument {
  _id: string
  userId: string
  title: string
  slug: string
  category: string
  year: string
  description: string
  imageUrl: string
  createdAt: Date
  updatedAt?: Date
}

export interface Design {
  id: string
  userId: string
  title: string
  slug: string
  category: string
  year: string
  description: string
  imageUrl: string
  createdAt: Date
  updatedAt?: Date
}
