import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load the private environment file from backend/.env
dotenv.config({ path: path.join(__dirname, ".env") });
console.log("DB USER:", process.env.DB_USER);
console.log("DB HOST:", process.env.DB_HOST);
const db = mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "hyra_db",
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // Local-development option for MySQL caching_sha2_password.
    // Use TLS or a trusted server public key in production.
    allowPublicKeyRetrieval: true
});

export default db;
