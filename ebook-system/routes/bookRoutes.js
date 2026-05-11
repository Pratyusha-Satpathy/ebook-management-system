const express = require("express");
const router = express.Router();
const Book = require("../models/Book");


// 👉 SEARCH BOOK (IMPORTANT - MUST BE FIRST)
router.get("/search", async (req, res) => {
  try {
    const title = req.query.title;

    const books = await Book.find({
      title: { $regex: title, $options: "i" }
    });

    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 👉 CREATE BOOK
router.post("/", async (req, res) => {
  try {
    const { title, author, isbn, quantity } = req.body;

    const book = new Book({
      title,
      author,
      isbn,
      quantity,
    });

    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 👉 GET ALL BOOKS
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// STOCK REPORT
router.get("/report/stock", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// 👉 GET BOOK BY ID (KEEP THIS LAST)
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 👉 UPDATE BOOK
router.put("/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedBook);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 👉 DELETE BOOK
router.delete('/:id', async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;