import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import pkg from 'pg';
const { Pool } = pkg;
import * as schema from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

// Create a connection to Supabase using postgres-js for Drizzle
const client = postgres(process.env.DATABASE_URL, {
  ssl: 'require', // Supabase requires SSL
  max: 10, // Connection pool size
  max_lifetime: 60 * 30, // 30 minutes
});

// Create a Pool instance for session store compatibility
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // Supabase requires SSL
  max: 10, // Connection pool size
});

export const db = drizzle(client, { schema });