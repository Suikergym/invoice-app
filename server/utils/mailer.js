const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendInvoiceMail = async (to, invoice, pdfBuffer) => {
  await transporter.sendMail({
    from: `"Facturatie App" <${process.env.EMAIL_USER}>`,
    to,
    subject: `Factuur ${invoice.factuurnummer || invoice._id}`,
    html: `
      <h2>Uw factuur</h2>
      <p>Beste ${invoice.klant},</p>
      <p>In de bijlage vindt u uw factuur.</p>
    `,
    attachments: [
      {
        filename: `factuur-${invoice.factuurnummer || invoice._id}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  });
};