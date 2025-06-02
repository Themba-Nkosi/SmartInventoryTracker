import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import { pool } from './db';

// Create PostgreSQL session store
const PgSession = connectPgSimple(session);

declare module 'express-session' {
  interface SessionData {
    user?: {
      id: number;
      username: string;
      isAdmin: boolean;
    };
  }
}

// Create and export session middleware
export const sessionMiddleware = session({
  store: new PgSession({
    pool,
    tableName: 'sessions',
    createTableIfMissing: true
  }),
  name: 'sks.sid',
  secret: process.env.SESSION_SECRET || 'dev-secret-key', // Use a secure key in production
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true,
    secure: false, // Set to false for development to ensure cookies work
    sameSite: 'lax' // Allow cookies to be sent with cross-site requests
  }
});