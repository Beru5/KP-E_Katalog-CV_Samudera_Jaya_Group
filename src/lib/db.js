import mysql from "mysql2/promise";

export const pool = mysql.createPool({
	host: import.meta.env.DB_HOST,
	port: Number(import.meta.env.DB_PORT) || 3306,
	timezone: "Z",
	user: import.meta.env.DB_USER,
	password: import.meta.env.DB_PASSWORD,
	database: import.meta.env.DB_NAME,
	waitForConnections: true,
	connectionLimit: 5,
	queueLimit: 0,
	ssl: import.meta.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
});
