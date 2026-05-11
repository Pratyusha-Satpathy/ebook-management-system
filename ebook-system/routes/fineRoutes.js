const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const Fine = require("../models/Fine");

// 👉 CALCULATE FINE
router.post("/calculate", async (req, res) => {
  try {
    const { transactionId } = req.body;

    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    const today = new Date();
    const dueDate = new Date(transaction.dueDate);

    if (today <= dueDate) {
      return res.json({ message: "No fine" });
    }

    const daysLate = Math.ceil(
      (today - dueDate) / (1000 * 60 * 60 * 24)
    );

    const fineAmount = daysLate * 10;

    const fine = await Fine.create({
      user: transaction.user,
      transaction: transaction._id,
      amount: fineAmount,
    });

    res.json({ message: "Fine calculated", fine });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 PAY FINE
router.put("/pay/:id", async (req, res) => {
  try {
    const fine = await Fine.findById(req.params.id);

    if (!fine) {
      return res.status(404).json({ message: "Fine not found" });
    }

    fine.paid = true;
    await fine.save();

    res.json({ message: "Fine paid", fine });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 VIEW ALL FINES
router.get("/", async (req, res) => {
  try {
    const fines = await Fine.find().populate("user transaction");
    res.json(fines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;