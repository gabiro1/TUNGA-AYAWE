import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { config } from './config.js';

const { Pool } = pg;
const schemaPath = fileURLToPath(new URL('./db/schema.sql', import.meta.url));

export const pool = new Pool({
  connectionString: config.databaseUrl,
  max: 10,
  idleTimeoutMillis: 30_000,
});

export async function connectDatabase() {
  if (!config.databaseUrl) {
    throw new Error('DATABASE_URL is not configured. Add it to backend/.env before starting the API.');
  }

  const migrationPool = new Pool({ connectionString: config.databaseUrlUnpooled || config.databaseUrl, max: 1 });
  await migrationPool.query('SELECT 1');
  const schema = await readFile(schemaPath, 'utf8');
  await migrationPool.query(schema);
  await migrationPool.end();
  console.log('PostgreSQL connected and schema verified');
}
