const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/Book"); // ✅ CORRECT PATH

const app = express();
app.use(express.json());

// ---------------- MongoDB Connection ----------------
mongoose
  .connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(async () => {
    console.log("MongoDB Connected Successfully");
    await initialInsert();
  })
  .catch(err => console.log(err));

// ---------------- Initial Insert ----------------
async function initialInsert() {
  const count = await Book.countDocuments();

  if (count === 0) {
    await Book.insertMany([
      {
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self Help",
        publishedYear: 2018,
        availableCopies: 5
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        publishedYear: 2005,
        availableCopies: 3
      },
      {
        title: "Clean Code",
        author: "Robert C Martin",
        category: "Programming",
        publishedYear: 2008,
        availableCopies: 4
      }
    ]);

    console.log("Initial books inserted");
  } else {
    console.log("Books already exist");
  }
}

// ---------------- Test Route ----------------
app.get("/", (req, res) => {
  res.send("Library Book Management API Running");
});

// ---------------- Server ----------------
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});