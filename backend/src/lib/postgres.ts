import pg from 'pg';

const { Pool } = pg;

let pool: InstanceType<typeof Pool> | null = null;

export function getPostgres(): InstanceType<typeof Pool> | null {
  if (pool) return pool;
  const conn = process.env.DATABASE_URL || process.env.PG_URL;
  if (!conn) return null;
  try {
    pool = new Pool({ connectionString: conn });
    return pool;
  } catch {
    return null;
  }
}

export async function query<T = unknown>(text: string, params?: unknown[]): Promise<T[]> {
  const p = getPostgres();
  if (!p) throw new Error('PostgreSQL not configured');
  const res = await p.query(text, params);
  return (res.rows || []) as T[];
}

export async function initPostgres(): Promise<void> {
  const p = getPostgres();
  if (!p) return;
  await p.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS projects (
      id UUID PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id),
      name TEXT NOT NULL,
      source_code TEXT,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}
