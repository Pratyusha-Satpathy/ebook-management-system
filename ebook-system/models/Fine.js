const mongoose = require("mongoose");

const fineSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction",
  },
  amount: Number,
  paid: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Fine", fineSchema);