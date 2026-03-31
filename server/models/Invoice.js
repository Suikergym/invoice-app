const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema(
  {
    naam: { type: String, required: true },
    adres: { type: String, required: true },
    postcode: { type: String, required: true },
    woonplaats: { type: String, required: true },
    email: { type: String },
    telefoon: { type: String },
  },
  { _id: false } // 👈 geen aparte id voor klant subdoc
);

const ItemSchema = new mongoose.Schema(
  {
    beschrijving: { type: String, required: true },
    aantal: { type: Number, required: true, default: 1 },
    prijs: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);


const InvoiceSchema = new mongoose.Schema({
  factuurNummer: { type: String, unique: true },
  klant: {
    naam: { type: String, required: true },
    adres: { type: String, required: true },
    postcode: { type: String, required: true },
    woonplaats: { type: String, required: true },
    email: String,
    telefoon: String,
  },

  datum: {
    type: String,
    required: true,
  },

  items: [
    {
      beschrijving: { type: String, required: true },
      aantal: { type: Number, required: true },
      prijs: { type: Number, required: true },
    },
  ],
});

module.exports = mongoose.model("Invoice", InvoiceSchema);