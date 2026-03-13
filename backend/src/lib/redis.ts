type RedisLike = { get: (k: string) => Promise<string | null>; set: (k: string, v: string, ex?: number) => Promise<void> };
let redisClient: RedisLike | null = null;

export async function getRedis(): Promise<RedisLike | null> {
  if (redisClient) return redisClient;
  const url = process.env.REDIS_URL || process.env.REDIS_URI;
  if (!url) return null;
  try {
    const { createClient } = await import('redis');
    const client = createClient({ url });
    await client.connect();
    redisClient = {
      get: (k: string) => client.get(k),
      set: async (k: string, v: string, ex?: number) => {
        await client.set(k, v, ex ? { EX: ex } : {});
      },
    };
    return redisClient;
  } catch {
    return null;
  }
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  const r = await getRedis();
  if (!r) return null;
  const raw = await r.get(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return raw as unknown as T;
  }
}

export async function cacheSet(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
  const r = await getRedis();
  if (!r) return;
  const s = typeof value === 'string' ? value : JSON.stringify(value);
  await r.set(key, s, ttlSeconds);
}
