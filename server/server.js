const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

// ✅ connect database
connectDB();

// ✅ create express app FIRST
const app = express();

// ✅ CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// ❗ remove duplicate cors() call
// app.use(cors());  ❌ DELETE THIS

// ✅ body parser
app.use(express.json());

// ✅ routes
app.use("/api/users", require("./routes/userRoutes"));

// ✅ test route (for assignment)
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully!" });
});

// ✅ start server
const PORT = process.env.PORT || 5000;
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully!" });
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));