import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import db from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("HYRA Backend is running!");
});

app.get("/api/db-test", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT DATABASE() AS database_name");
        res.json({
            message: "MySQL connected successfully!",
            database: rows[0].database_name
        });
    } catch (error) {
        console.error("Database error:", error.message);
        res.status(500).json({
            message: "Database connection failed",
            error: error.message
        });
    }
});

const PORT = Number(process.env.PORT || 5000);
app.listen(PORT, () => {
    console.log(`HYRA Backend running on port ${PORT}`);
});
