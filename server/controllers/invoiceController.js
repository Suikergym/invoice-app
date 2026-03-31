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

    console.log("LAST INVOICE:", last);

    let nextNumber = 1;
    if (last) {
      const parts = last.factuurNummer.split("-");
      nextNumber = parseInt(parts[parts.length - 1]) + 1;
    }

    const factuurNummer = `Factuur ${year}-${String(nextNumber).padStart(4, "0")}`;
    console.log("GENERATED:", factuurNummer);

    const invoice = await Invoice.create({ ...req.body, factuurNummer });
    console.log("SAVED INVOICE:", invoice.factuurNummer);

    res.status(201).json(invoice);
  } catch (err) {
    console.error("❌ ERROR DETAILS:", err);
    res.status(400).json({
      message: "Failed to create invoice",
      error: err.message,
      fields: err.errors || null,
    });
  }
};

// UPDATE invoice
exports.updateInvoice = async (req, res) => {
  try {
    const updated = await Invoice.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updated) {
      return res.status(404).json({ message: "Invoice not found" });
    }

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