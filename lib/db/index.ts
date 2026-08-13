import { MongoClient } from 'mongodb'
import type { Db } from 'mongodb'

import { designCollection, type Design, type DesignDocument } from './schema'

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB || 'portfolio'

declare global {
  // eslint-disable-next-line no-var
  var __mongoClient: MongoClient | undefined
  // eslint-disable-next-line no-var
  var __mongoClientPromise: Promise<MongoClient> | undefined
}

function getClient(): MongoClient | undefined {
  if (!uri) return undefined
  if (!global.__mongoClient) {
    global.__mongoClient = new MongoClient(uri)
  }
  return global.__mongoClient
}

const client = getClient()

function getClientPromise(): Promise<MongoClient> {
  if (!client) {
    return Promise.reject(
      new Error('MONGODB_URI is not configured. Add it to your .env.local file.')
    )
  }
  if (!global.__mongoClientPromise) {
    global.__mongoClientPromise = client.connect()
  }
  return global.__mongoClientPromise
}

const db: Db = client ? client.db(dbName) : ({} as Db)

async function getDb(): Promise<Db> {
  await getClientPromise()
  return client!.db(dbName)
}

export { client, db, getDb, designCollection, type Design, type DesignDocument }
