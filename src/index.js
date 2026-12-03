/*console.log("Starting application!");

import db from "./database.js";

console.log("Database connected successfully!");

db.close();*/

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import db from "./database.js";
import bcrypt from "bcryptjs";

const app = express();
app.use("/models", express.static("src/models"));
app.use("/services", express.static("src/services"));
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



// Signup
app.post("/signup", async (request, response) => {
    try {
        const { username, email, password } = request.body;

        if (!username.trim() || !email.trim() || !password) {
            return response.status(400).json({
                message: "Please fill in all fields!"
            });
        }

        //Due to very limited time, the password validation will be left simple to make it easier to login/signup and test the workflow.
        if (password.length < 6) {
            return response.status(400).json({
                message: "Password must be at least 6 characters long."
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user into SQLite
        const statement = db.prepare(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)"
        );

        statement.run(
            username.trim(),
            email.trim().toLowerCase(),
            hashedPassword
        );

        response.status(201).json({
            message: "Account created successfully!"
        });

    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return response.status(409).json({
                message: "Email is already registered."
            });
        }

        console.error(error);

        response.status(500).json({
            message: "Something went wrong."
        });
    }
});



// Login
app.post("/login", async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email.trim() || !password) {
            return response.status(400).json({
                message: "Please fill in all fields!"
            });
        }

        // Find the user by email
        const statement = db.prepare(
            "SELECT * FROM users WHERE email = ?"
        );

        const user = statement.get(email.trim().toLowerCase());

        if (!user) {
            return response.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Compare entered password with stored hash
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return response.status(401).json({
                message: "Invalid email or password."
            });
        }

        response.status(200).json({
            message: "Login successful!",
            username: user.username
        });

    } catch (error) {
        console.error(error);

        response.status(500).json({
            message: "Something went wrong."
        });
    }
});



// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});