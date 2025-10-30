const express = require("express");
const app = express();
const PORT = 3000; // you can change the port if needed

// Define a route for "/"
app.get("/", (req, res) => {
    res.send("Hello World from Express!");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
}); 