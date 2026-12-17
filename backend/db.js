import pg from 'pg';
import 'dotenv/config';

const url = process.env.DATABASE_URL || '';
const isLocal = url.includes('localhost');

const pool = new pg.Pool({
  connectionString: url,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

export default pool;