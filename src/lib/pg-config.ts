import type { PoolConfig } from "pg";

/**
 * Shared Postgres configuration for local development, Vercel serverless functions,
 * and hosted Postgres providers (Neon, Supabase, Vercel Postgres, Railway, Render, etc.).
 */
export function getDatabaseUrl() {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    "postgresql://ag@localhost:5432/boarding_schools";
  return url;
}

export function getPgPoolConfig(): PoolConfig {
  const connectionString = getDatabaseUrl();
  const isLocal =
    connectionString.includes("@localhost") ||
    connectionString.includes("@127.0.0.1") ||
    connectionString.startsWith("postgresql:///") ||
    connectionString.startsWith("postgres:///");

  let ssl: PoolConfig["ssl"] = false;
  if (!isLocal) {
    const sslMode = process.env.PGSSLMODE || process.env.PGSSL;
    const needsSsl =
      sslMode === "require" ||
      connectionString.includes("sslmode=require") ||
      connectionString.includes("sslmode=verify-full") ||
      connectionString.includes("sslmode=verify-ca") ||
      /neon\.tech|supabase\.(co|net|com)|railway\.app|render\.com|vercel-storage\.com|crunchy\.io|timescale|tigerdata/.test(
        connectionString
      );

    if (needsSsl || sslMode !== "disable") {
      ssl = { rejectUnauthorized: false };
    }
  }

  return {
    connectionString,
    // Small pools per serverless instance so Postgres connection limits are not exhausted.
    max: process.env.VERCEL ? Number(process.env.PGPOOL_MAX || 2) : 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 15_000,
    allowExitOnIdle: Boolean(process.env.VERCEL),
    ...(ssl ? { ssl } : { ssl: false }),
  };
}
