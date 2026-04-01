const mongoose = require("mongoose");

// ─── Customer schema (optioneel herbruikbaar) ────────────────────────────────

const CustomerSchema = new mongoose.Schema(
  {
    naam: { type: String, required: true },
    adres: { type: String, required: true },
    postcode: { type: String, required: true },
    woonplaats: { type: String, required: true },
    email: { type: String },
    telefoon: { type: String },
  },
  { _id: false },
);

// ─── Item schema (MET DATUM PER DIENST) ──────────────────────────────────────
const ItemSchema = new mongoose.Schema(
  {
    datum: {
      type: Date,
      required: true,
      default: Date.now,
    },
    beschrijving: { type: String, required: true },
    aantal: { type: Number, required: true, default: 1 },
    prijs: { type: Number, required: true, default: 0 },
  },
  { _id: false },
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

  // ✔ BELANGRIJK: datum als Date (niet String)
  datum: {
    type: Date,
    required: true,
    default: Date.now,
  },

  items: [
    {
      beschrijving: { type: String, required: true },
      aantal: { type: Number, required: true },
      prijs: { type: Number, required: true },

      // ✔ NIEUW: dienst datum per item
      serviceDatum: { type: Date, required: false }, // ✅ was: datum
    },
  ],
});

module.exports = mongoose.model("Invoice", InvoiceSchema);
