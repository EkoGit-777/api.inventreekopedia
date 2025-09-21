// migrate.js
import pool from "./config/db.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrationsDir = path.join(__dirname, "migrations");

async function ensureMigrationsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS migrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      run_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

async function runMigrations() {
  try {
    await ensureMigrationsTable();

    const [rows] = await pool.query("SELECT name FROM migrations");
    const appliedMigrations = rows.map(row => row.name);

    const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith(".js"));

    for (const file of files) {
      if (!appliedMigrations.includes(file)) {
        console.log(`Running migration: ${file}`);
        const migration = await import(`./migrations/${file}`);
        await migration.up(pool);
        await pool.query("INSERT INTO migrations (name) VALUES (?)", [file]);
      }
    }

    console.log("All migrations applied successfully 🚀");
    process.exit(0);
  } catch (err) {
    console.error("Migration failed:", err);
    process.exit(1);
  }
}

runMigrations();
