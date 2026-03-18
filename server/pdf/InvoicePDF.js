const React = require("react");
const {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image
} = require("@react-pdf/renderer");

// Styles
const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 12,
    padding: 40,
    backgroundColor: "#fff"
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    alignItems: "center"
  },
  logo: {
    width: 100,
    height: 50
  },
  companyInfo: {
    textAlign: "right"
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333"
  },
  section: {
    marginBottom: 20
  },
  table: {
    display: "table",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20
  },
  tableRow: {
    flexDirection: "row"
  },
  tableColHeader: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f0f0f0",
    padding: 5,
    fontWeight: "bold"
  },
  tableCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 5
  },
  totals: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
    marginRight: 0
  },
  totalLabel: { width: "50%", textAlign: "right", paddingRight: 10, fontWeight: "bold" },
  totalValue: { width: "50%", textAlign: "right", paddingRight: 10 },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 10,
    color: "#888"
  }
});

function InvoicePDF({ invoice }) {
  const subtotal = invoice.items?.reduce((acc, i) => acc + i.aantal * i.prijs, 0) || 0;
  const taxRate = 0.21;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return React.createElement(
    Document,
    null,
    React.createElement(
      Page,
      { size: "A4", style: styles.page },
      // Header
      React.createElement(
        View,
        { style: styles.header },
        React.createElement(Image, { src: "/logo.png", style: styles.logo }),
        React.createElement(
          View,
          { style: styles.companyInfo },
          React.createElement(Text, null, "Mijn Bedrijf BV"),
          React.createElement(Text, null, "Straat 123"),
          React.createElement(Text, null, "1234 AB Plaats"),
          React.createElement(Text, null, "Email: info@bedrijf.nl")
        )
      ),
      // Titel
      React.createElement(Text, { style: styles.title }, "FACTUUR"),
      // Klantinfo
      React.createElement(
        View,
        { style: styles.section },
        React.createElement(Text, null, `Klant: ${invoice.klant}`),
        React.createElement(Text, null, `Datum: ${invoice.datum}`),
        React.createElement(Text, null, `Factuurnummer: ${invoice._id}`)
      ),
      // Tabel items
      React.createElement(
        View,
        { style: styles.table },
        // Header
        React.createElement(
          View,
          { style: styles.tableRow },
          React.createElement(Text, { style: styles.tableColHeader }, "Beschrijving"),
          React.createElement(Text, { style: styles.tableColHeader }, "Aantal"),
          React.createElement(Text, { style: styles.tableColHeader }, "Prijs (€)"),
          React.createElement(Text, { style: styles.tableColHeader }, "Subtotaal (€)")
        ),
        // Items
        invoice.items?.map((item, idx) =>
          React.createElement(
            View,
            { style: styles.tableRow, key: idx },
            React.createElement(Text, { style: styles.tableCol }, item.beschrijving),
            React.createElement(Text, { style: styles.tableCol }, item.aantal),
            React.createElement(Text, { style: styles.tableCol }, item.prijs.toFixed(2)),
            React.createElement(Text, { style: styles.tableCol }, (item.aantal * item.prijs).toFixed(2))
          )
        )
      ),
      // Totalen
      React.createElement(
        View,
        { style: styles.totals },
        React.createElement(Text, { style: styles.totalLabel }, "Subtotaal:"),
        React.createElement(Text, { style: styles.totalValue }, `€ ${subtotal.toFixed(2)}`)
      ),
      React.createElement(
        View,
        { style: styles.totals },
        React.createElement(Text, { style: styles.totalLabel }, "BTW (21%):"),
        React.createElement(Text, { style: styles.totalValue }, `€ ${tax.toFixed(2)}`)
      ),
      React.createElement(
        View,
        { style: styles.totals },
        React.createElement(Text, { style: styles.totalLabel }, "Totaal:"),
        React.createElement(Text, { style: styles.totalValue }, `€ ${total.toFixed(2)}`)
      ),
      // Footer
      React.createElement(
        Text,
        { style: styles.footer },
        "Bedankt voor uw opdracht! Betaling binnen 14 dagen op rekeningnummer NL00BANK0123456789."
      )
    )
  );
}

module.exports = InvoicePDF;