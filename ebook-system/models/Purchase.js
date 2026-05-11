const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({
  bookTitle: String,
  quantity: Number,
  requestedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
 
  status: {
    type: String,
    enum: ["pending", "approved"],
    default: "pending",
  },
  invoiceNumber: String,
invoiceDate: {
  type: Date,
  default:Date,
},
});

module.exports = mongoose.model("Purchase", purchaseSchema);