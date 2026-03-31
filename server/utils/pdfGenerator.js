const React = require("react");
const ReactPDF = require("@react-pdf/renderer");
const InvoicePDF = require("../pdf/InvoicePDF").default;
const { renderToBuffer } = ReactPDF;

exports.generateInvoicePDF = async (invoice) => {
  const element = React.createElement(InvoicePDF, { invoice });

  const buffer = await renderToBuffer(element);
  return buffer;
};