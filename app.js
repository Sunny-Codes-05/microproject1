const express = require("express");
const path = require("path");
const app = express();

// Import JSON data
const items = require("./data/items.json");

// Middleware to serve static files
app.use(express.static(path.join(__dirname, "public")));

// Route to send JSON data
app.get("/api/items", (req, res) => {
    res.json(items);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
