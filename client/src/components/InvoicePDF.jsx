import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  Image
} from "@react-pdf/renderer";

// Optioneel: custom fonts
// Font.register({
//   family: "Roboto",
//   src: "/fonts/Roboto-Regular.ttf"
// });

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 12,
    padding: 40,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 50,
  },
  companyInfo: {
    textAlign: "right",
  },
  section: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  table: {
    display: "table",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableColHeader: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f0f0f0",
    padding: 5,
    fontWeight: "bold",
  },
  tableCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 5,
  },
  totals: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
    marginRight: 0,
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
    color: "#888",
  },
});

export default function InvoicePDF({ invoice }) {
  const subtotal = invoice.items?.reduce((acc, i) => acc + i.aantal * i.prijs, 0) || 0;
  const taxRate = 0.21; // 21% BTW
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* HEADER */}
        <View style={styles.header}>
          {/* Logo: pas dit pad aan of laat leeg */}
          <Image src="/logo.png" style={styles.logo} />
          <View style={styles.companyInfo}>
            <Text>Mijn Bedrijf BV</Text>
            <Text>Straat 123</Text>
            <Text>1234 AB Plaats</Text>
            <Text>Email: info@bedrijf.nl</Text>
          </View>
        </View>

        {/* TITEL */}
        <Text style={styles.title}>FACTUUR</Text>

        {/* KLANTINFO */}
        <View style={styles.section}>
          <Text><Text style={{ fontWeight: "bold" }}>Klant:</Text> {invoice.klant}</Text>
          <Text><Text style={{ fontWeight: "bold" }}>Datum:</Text> {invoice.datum}</Text>
          <Text><Text style={{ fontWeight: "bold" }}>Factuurnummer:</Text> {invoice._id}</Text>
        </View>

        {/* TABEL ITEMS */}
        <View style={styles.table}>
          {/* Header */}
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Beschrijving</Text>
            <Text style={styles.tableColHeader}>Aantal</Text>
            <Text style={styles.tableColHeader}>Prijs (€)</Text>
            <Text style={styles.tableColHeader}>Subtotaal (€)</Text>
          </View>
          {/* Items */}
          {invoice.items?.map((item, idx) => (
            <View style={styles.tableRow} key={idx}>
              <Text style={styles.tableCol}>{item.beschrijving}</Text>
              <Text style={styles.tableCol}>{item.aantal}</Text>
              <Text style={styles.tableCol}>{item.prijs.toFixed(2)}</Text>
              <Text style={styles.tableCol}>{(item.aantal * item.prijs).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {/* TOTALEN */}
        <View style={styles.totals}>
          <Text style={styles.totalLabel}>Subtotaal:</Text>
          <Text style={styles.totalValue}>€ {subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.totals}>
          <Text style={styles.totalLabel}>BTW (21%):</Text>
          <Text style={styles.totalValue}>€ {tax.toFixed(2)}</Text>
        </View>
        <View style={styles.totals}>
          <Text style={styles.totalLabel}>Totaal:</Text>
          <Text style={styles.totalValue}>€ {total.toFixed(2)}</Text>
        </View>

        {/* FOOTER */}
        <Text style={styles.footer}>Bedankt voor uw opdracht! Betaling binnen 14 dagen op rekeningnummer NL00BANK0123456789.</Text>
      </Page>
    </Document>
  );
}