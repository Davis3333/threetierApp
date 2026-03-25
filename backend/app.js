const express = require('express');
const os = require('os');
const db = require('./db');

const app = express();

// INTENTIONAL BUG: wrong default port
const PORT = process.env.PORT || 5000;

// Root route
app.get('/', (req, res) => {
    res.send(`Hello from ${os.hostname()}`);
});

// DB route
app.get('/data', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Database Error");
        }
        res.json(results);
    });
});

// Crash route for testing systemctl
app.get('/crash', (req, res) => {
    process.exit(1);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
