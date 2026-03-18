const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  beschrijving: { type: String, required: true },
  aantal: { type: Number, required: true },
  prijs: { type: Number, required: true }
});

const InvoiceSchema = new mongoose.Schema({
  klant: { type: String, required: true },
  datum: { type: Date, required: true },
  items: [ItemSchema]
}, { timestamps: true });

module.exports = mongoose.model("Invoice", InvoiceSchema);