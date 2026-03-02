import mysql from "mysql2/promise";

/* ──────────────────────────────────────────────
   Singleton MySQL Connection Pool
   يُنشئ Pool واحد ويعيد استخدامه في جميع الطلبات
   ────────────────────────────────────────────── */

let pool: mysql.Pool | null = null;

export function getPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DATABASE_HOST || "localhost",
      port: Number(process.env.DATABASE_PORT) || 3306,
      user: process.env.DATABASE_USER || "said_user",
      password: process.env.DATABASE_PASSWORD || "Said@db2026",
      database: process.env.DATABASE_NAME || "said_marketing",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: "utf8mb4",
    });
  }
  return pool;
}

export default getPool;
