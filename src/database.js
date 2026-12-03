import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";

mkdirSync("database", { recursive: true });

const db = new Database("database/banking.db");

db.exec(
    "CREATE TABLE IF NOT EXISTS users(" +
    "id INTEGER PRIMARY KEY AUTOINCREMENT," +
    "username TEXT NOT NULL," +
    "email TEXT NOT NULL UNIQUE," +
    "password TEXT NOT NULL)"
);

export default db;