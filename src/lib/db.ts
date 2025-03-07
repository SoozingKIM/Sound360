import { neon } from '@neondatabase/serverless';

export async function query(queryString: string, params: (string | boolean)[]) {
  const sql = neon(process.env.DATABASE_URL!);
  const result = await sql(queryString, params);
  return result;
}
