const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
  },
  issueDate: {
    type: Date,
    default: Date.now,
  },
  dueDate: {
    type: Date, // 👉 ADD THIS
  },
  returnDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["issued", "returned"],
    default: "issued",
  },
});

module.exports = mongoose.model("Transaction", transactionSchema);