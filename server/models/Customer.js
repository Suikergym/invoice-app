const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  naam: { type: String, required: true },
  adres: { type: String, required: true },
  postcode: { type: String, required: true },
  woonplaats: { type: String, required: true },
  email: { type: String, required: true },
  telefoon: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Customer", CustomerSchema);