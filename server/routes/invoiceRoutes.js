const express = require("express");
const router = express.Router();
const controller = require("../controllers/invoiceController");
const fs = require("fs-extra");
const path = require("path");
const React = require("react");
const ReactPDF = require("@react-pdf/renderer");

const Invoice = require("../models/Invoice");
const InvoicePDF = require("../pdf/InvoicePDF");

// POST /api/invoices/:id/download
router.post("/:id/download", async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).send("Factuur niet gevonden");

    // Zorg dat de map bestaat
    const dir = path.join(__dirname, "../invoices");
    await fs.ensureDir(dir);

    // PDF-bestandsnaam
    const fileName = `${invoice.factuurNummer}.pdf`;
    const filePath = path.join(dir, fileName);

    // Genereer PDF
    await ReactPDF.render(
      React.createElement(InvoicePDF, { invoice }),
      filePath
    );

    // Stuur bestandspad terug
    res.json({ message: "PDF opgeslagen", fileName });
  } catch (err) {
    console.error(err);
    res.status(500).send("Fout bij genereren PDF");
  }
});

router.get("/", controller.getInvoices);
router.post("/", controller.createInvoice);
router.put("/:id", controller.updateInvoice);
router.delete("/:id", controller.deleteInvoice);
router.post("/:id/send", controller.sendInvoice);

module.exports = router;