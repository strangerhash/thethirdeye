import { MongoClient, Db } from 'mongodb';

let client: MongoClient | null = null;
let db: Db | null = null;

export function getMongoDb(): Db | null {
  return db;
}

export async function connectMongo(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URL;
  if (!uri) return null;
  if (db) return db;
  try {
    client = new MongoClient(uri);
    await client.connect();
    db = client.db(process.env.MONGO_DB_NAME || 'thethirdeye');
    return db;
  } catch {
    return null;
  }
}

export async function getAuditResultsCollection() {
  const d = await connectMongo();
  if (!d) return null;
  return d.collection('audit_results');
}
