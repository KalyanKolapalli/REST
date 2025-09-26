require("dotenv").config();

var express = require("express");
var DataBase = require("./dataBase/db");
const router = require("./routes/Book-routes");

var app = express();

// Connect to database
DataBase();

// Middleware
app.use(express.json()); // ✅ Correct usage
app.use("/api/books",router)
var PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
