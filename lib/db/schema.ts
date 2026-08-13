import {
  boolean,
  text,
  timestamp,
  pgTable,
} from 'drizzle-orm/pg-core'

export const user = pgTable('user', {
  id: text('id').primaryKey(),

  name: text('name').notNull(),

  email: text('email')
    .notNull()
    .unique(),

  emailVerified: boolean('emailVerified')
    .notNull()
    .default(false),

  image: text('image'),

  createdAt: timestamp('createdAt')
    .notNull()
    .defaultNow(),

  updatedAt: timestamp('updatedAt')
    .notNull()
    .defaultNow(),
})

export const design = pgTable('design', {
  id: text('id').primaryKey(),

  userId: text('userId')
    .notNull()
    .references(() => user.id, {
      onDelete: 'cascade',
    }),

  title: text('title').notNull(),

  slug: text('slug')
    .notNull()
    .unique(),

  category: text('category').notNull(),

  year: text('year').notNull(),

  description: text('description').notNull(),

  imageUrl: text('imageUrl').notNull(),

  createdAt: timestamp('createdAt')
    .notNull()
    .defaultNow(),
})