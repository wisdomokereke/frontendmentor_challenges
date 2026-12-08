const path = require("path");

const express = require("express");

// Create an Express application
const app = express();

// Define a port
const PORT = 3000;

// Middleware
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));

// Create a route
app.get("/", (req, res) => {
  res.send("My server is running!");
});

app.post("/register", (req, res) => {
  const { fullName, email, password } = req.body;

  console.log(fullName, email, password);

  res.json({
    message: "Resgistration request received!",
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
