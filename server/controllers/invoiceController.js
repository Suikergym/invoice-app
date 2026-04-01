const Invoice = require("../models/Invoice");
const { sendInvoiceMail } = require("../utils/mailer");
const { generateInvoicePDF } = require("../utils/pdfGenerator");

// GET all invoices
exports.getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) {
    console.error("Get invoices error:", err);
    res.status(500).json({ message: "Failed to fetch invoices" });
  }
};

// CREATE invoice
exports.createInvoice = async (req, res) => {
  try {
const year = new Date().getFullYear();
    console.log("YEAR:", year);

    const last = await Invoice.findOne(
      { factuurNummer: { $regex: `^Factuur ${year}` } },
      {},
      { sort: { factuurNummer: -1 } }
    );

    let nextNumber = 1;
    if (last) {
      const parts = last.factuurNummer.split("-");
      nextNumber = parseInt(parts[parts.length - 1]) + 1;
    }

    const factuurNummer = `Factuur ${year}-${String(nextNumber).padStart(4, "0")}`;

    console.log(`factuurnummer: ${factuurNummer}`)

    const data = req.body;

    const count = await Invoice.countDocuments();

    const invoice = await Invoice.create({
      factuurNummer,
      klant: data.klant,
      datum: data.datum ? new Date(data.datum) : new Date(),
      items: (data.items || []).map((item) => ({
        beschrijving: item.beschrijving,
        aantal: item.aantal,
        prijs: item.prijs,
        serviceDatum: item.serviceDatum ? new Date(item.serviceDatum) : null,
      })),
    });

    console.log(invoice); 
    res.json(invoice);
  } catch (err) {
    console.error(err);
    res.status(500).send("Fout bij maken factuur");
  }
};

// UPDATE invoice
exports.updateInvoice = async (req, res) => {
  try {
    const data = req.body;

    const updated = await Invoice.findByIdAndUpdate(
      req.params.id,
      {
        klant: data.klant,
        datum: data.datum ? new Date(data.datum) : new Date(),
        items: (data.items || []).map((item) => ({
          beschrijving: item.beschrijving,
          aantal: item.aantal,
          prijs: item.prijs,
          serviceDatum: item.serviceDatum ? new Date(item.serviceDatum) : null,
        })),
      },
      { new: true, runValidators: true },
    );

    if (!updated) return res.status(404).json({ message: "Invoice not found" });
    res.json(updated);
  } catch (err) {
    console.error("Update invoice error:", err);
    res.status(400).json({ message: "Failed to update invoice" });
  }
};

// DELETE invoice
exports.deleteInvoice = async (req, res) => {
  try {
    const deleted = await Invoice.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json({ message: "Invoice deleted successfully" });
  } catch (err) {
    console.error("Delete invoice error:", err);
    res.status(500).json({ message: "Failed to delete invoice" });
  }
};

exports.sendInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    // 📄 PDF genereren
    const pdfBuffer = await generateInvoicePDF(invoice);

    // ✉️ Mail sturen
    await sendInvoiceMail(req.body.email, invoice, pdfBuffer);

    res.json({ message: "Factuur succesvol verzonden met PDF!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Mail failed", error: err.message });
  }
};
