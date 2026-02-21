require("dotenv").config();                // Load environment variables from .env file


const express = require("express");          // Import Express framework
const app = express();                       // Create an Express application
app.use(express.json());                    // Middleware to parse JSON bodies

app.get("/", (req, res) => {
     res.send("My Week2 API!");
});


app.post("/register", (req, res) => {
     const { name, email } = req.body;
     if (!name || !email) {
          return res.status(400).send("Name and email are required.");
     }
     return res.status(201).send(`Hello ${name}!!`);
});

app.get("/user/:id", (req, res) => {
     const userId = req.params.id; 
     res.send(`User ${userId} profile`);
});

const PORT = process.env.PORT;      // Set the port from environment variables
app.listen(PORT, () => {
     console.log(`Server is running on port ${PORT}`);
});

