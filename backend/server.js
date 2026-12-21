const express = require("express");
const pool = require("./db");
const bcrypt = require("bcrypt");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Login backend is running!");
});
app.get("/db-test", async (req, res) =>{
    try {
        const result = await pool.query("SELECT NOW()");
        res.send("Database connected successfully!");
    } catch (error) {
        console.error(error);
        res.status(500).send("Database connection failed");
    }
});
app.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).send("All fields are required");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email",
            [username, email, hashedPassword] 
        );

        res.status(201).json({
            message:"User registered successfully",
            user: result.rows[0]
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).send("Email already exists");
        }

        console.error(error);
        res.status(500).send("Registration failed");
    }
});
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).send("Email and password are required");
        }
        
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );
        if (result.rows.length === 0) {
            return res.status(401).send("Invalid email or password");
        }
        const user = result.rows[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            return res.status(401).send("Invalid email or password");
        }
        res.status(200).json({
            message: "Login successful",
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Login failed");
    }
});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 