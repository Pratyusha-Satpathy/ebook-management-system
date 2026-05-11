const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const Book = require("../models/Book");

// 👉 ISSUE BOOK
router.post("/issue", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    const { bookId } = req.body;

    const book = await Book.findById(bookId);
    console.log("FOUND BOOK:", book);

    if (!book || book.quantity <= 0) {
      return res.status(400).json({ message: "Book not available" });
    }

    book.quantity -= 1;
    await book.save();

    const transaction = new Transaction({
  
      book: bookId,
      issueDate: new Date(),
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
       status: "issued"
    });

    await transaction.save();

    res.status(201).json({ message: "Book issued", transaction });
  } catch (err) {
    console.log("ERROR:",err.message)
    res.status(500).json({ error: err.message });
  }
});

// 👉 RETURN BOOK
router.post("/return", async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.status === "returned") {
      return res.status(400).json({ message: "Already returned" });
    }

    transaction.status = "returned";
    transaction.returnDate = new Date();

    await transaction.save();

    const book = await Book.findById(transaction.book);
    book.quantity += 1;
    await book.save();

    res.json({ message: "Book returned", transaction });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 RENEW BOOK (NEW - IMPORTANT)
router.post("/renew", async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.status === "returned") {
      return res.status(400).json({ message: "Cannot renew returned book" });
    }

    // extend due date by 7 days
    transaction.dueDate = new Date(
      transaction.dueDate.getTime() + 7 * 24 * 60 * 60 * 1000
    );

    await transaction.save();

    res.json({ message: "Book renewed", transaction });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 GET ALL TRANSACTIONS
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("user")
      .populate("book");

    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// REPORT: ISSUED
router.get("/report/issued", async (req, res) => {
  const data = await Transaction.find({ status: "issued" })
    .populate("user book");
  res.json(data);
});

// REPORT: OVERDUE
router.get("/report/overdue", async (req, res) => {
  const today = new Date();

  const data = await Transaction.find({
    dueDate: { $lt: today },
    status: "issued"
  }).populate("user book");

  res.json(data);
});

// BORROW HISTORY
router.get("/user/:userId", async (req, res) => {
  const data = await Transaction.find({ user: req.params.userId })
    .populate("book");

  res.json(data);
});

// REMINDER
router.get("/reminders", async (req, res) => {
  const today = new Date();

  const data = await Transaction.find({
    dueDate: {
      $lt: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000)
    },
    status: "issued"
  }).populate("user book");

  res.json(data);
});

module.exports = router;
router.get("/search", async (req, res) => {
  try {
    const title = req.query.title;

    const transactions = await Transaction.find()
      .populate("book")
      .then((data) =>
        data.filter((t) =>
          t.book?.title.toLowerCase().includes(title.toLowerCase())
        )
      );

    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});