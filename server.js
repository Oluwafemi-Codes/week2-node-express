const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Custom Middleware: Log requests (Bonus)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// JSON Parsing Middleware
app.use(express.json());

// Serve static HTML page at /
app.use(express.static(path.join(__dirname, 'public')));

// POST /user -> Accepts {name, email}; responds "Hello, [name]!"
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Error handling (400 for missing data)
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required fields.' });
    }

    res.send(`Hello, ${name}!`);
});

// GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`User ${userId} profile`);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
