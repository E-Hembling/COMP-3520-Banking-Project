/*console.log("Starting application!");

import db from "./database.js";

console.log("Database connected successfully!");

db.close();*/

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import db from "./database.js";

const app = express();
const PORT = 3000;

// Get the current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Display the HTML page
app.get("/", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../index.html"));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});