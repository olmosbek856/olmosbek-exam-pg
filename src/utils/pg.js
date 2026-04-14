import { Pool } from "pg";

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DBNAME,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export async function query(sql, ...params) {
  let client = null;

  try {
    client = await pool.connect();

    const result = await client.query(sql, params);

    return result.rows;
  } finally {
    if (client) {
      client.release();
    }
  }
}
