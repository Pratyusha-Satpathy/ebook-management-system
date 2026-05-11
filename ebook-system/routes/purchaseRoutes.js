const express = require("express");
const router = express.Router();
const Purchase = require("../models/Purchase");
const Book = require("../models/Book");

// 👉 CREATE PURCHASE REQUEST
router.post("/", async (req, res) => {
  try {
    const { bookTitle, quantity, userId, invoiceNumber } = req.body;

    const request = new Purchase({
      bookTitle,
      quantity,
      requestedBy: userId,
      invoiceNumber   // ✅ ADD THIS
    });

    await request.save();

    res.status(201).json({ message: "Purchase request created", request });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 VIEW ALL PURCHASE REQUESTS
router.get("/", async (req, res) => {
  try {
    const requests = await Purchase.find().populate("requestedBy");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 APPROVE PURCHASE (IMPORTANT STEP)
router.put("/approve/:id", async (req, res) => {
  try {
    const request = await Purchase.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // update status
    request.status = "approved";
    request.invoiceNumber=req.body.invoiceNumber;
    request.invoiceDate= new Date();
    await request.save();

    // add/update book stock
    let book = await Book.findOne({ title: request.bookTitle });

    if (book) {
      book.quantity += request.quantity;
      await book.save();
    } else {
      await Book.create({
        title: request.bookTitle,
        author: "Unknown",
        quantity: request.quantity,
      });
    }

    res.json({ message: "Purchase approved & stock updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// PURCHASE REPORT
router.get("/report/history", async (req, res) => {
  const data = await Purchase.find().populate("requestedBy");
  res.json(data);
});

module.exports = router;