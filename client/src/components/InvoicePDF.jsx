import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

// ─── Company defaults ────────────────────────────────────────────────────────
// Change these to your real details
const BEDRIJF = {
  naam: "Mijn Bedrijf BV",
  adres: "Straat 123",
  postcode: "1234 AB",
  plaats: "Amsterdam",
  email: "info@bedrijf.nl",
  telefoon: "020-1234567",
  kvk: "12345678",
  btw: "NL123456789B01",
  iban: "NL00 BANK 0123 4567 89",
};

const BTW_RATE = 0.21;
const BETAALTERMIJN_DAGEN = 14;

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    padding: 50,
    color: "#1f2937",
    backgroundColor: "#ffffff",
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  companyName: {
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
    color: "#111827",
  },
  companyDetail: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.6,
  },
  invoiceBlock: {
    alignItems: "flex-end",
  },
  invoiceTitle: {
    fontSize: 26,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    letterSpacing: 2,
    marginBottom: 8,
  },
  invoiceMeta: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.8,
    textAlign: "right",
  },
  invoiceMetaValue: {
    fontSize: 9,
    color: "#111827",
    fontFamily: "Helvetica-Bold",
    textAlign: "right",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },

  // Divider
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    marginBottom: 24,
  },

  // Bill to
  billSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  billBlock: {
    width: "45%",
  },
  billTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#9ca3af",
    letterSpacing: 1,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  billName: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginBottom: 3,
  },
  billDetail: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.6,
  },

  // Payment info block
  payBlock: {
    width: "45%",
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 4,
  },
  payRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  payLabel: {
    fontSize: 9,
    color: "#9ca3af",
  },
  payValue: {
    fontSize: 9,
    color: "#111827",
    fontFamily: "Helvetica-Bold",
  },

  // Table
  table: {
    marginBottom: 24,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#111827",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 3,
    marginBottom: 2,
  },
  tableHeaderText: {
    color: "#ffffff",
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  tableRowAlt: {
    backgroundColor: "#f9fafb",
  },
  colDesc: { width: "50%", fontSize: 10 },
  colNum: { width: "16.66%", textAlign: "right", fontSize: 10 },

  // Totals
  totalsContainer: {
    alignItems: "flex-end",
    marginBottom: 40,
  },
  totalsBox: {
    width: "45%",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
  },
  totalLabel: {
    fontSize: 9,
    color: "#6b7280",
  },
  totalValue: {
    fontSize: 9,
    color: "#374151",
  },
  totalDivider: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    marginVertical: 6,
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 6,
  },
  grandTotalLabel: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  grandTotalValue: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 36,
    left: 50,
    right: 50,
  },
  footerDivider: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    marginBottom: 8,
  },
  footerText: {
    fontSize: 8,
    color: "#9ca3af",
    textAlign: "center",
    lineHeight: 1.6,
  },
});

// ─── Helpers ─────────────────────────────────────────────────────────────────
const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const addDays = (dateStr, days) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const euro = (n) =>
  "€ " + Number(n).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ─── Component ────────────────────────────────────────────────────────────────
export default function InvoicePDF({ invoice }) {
  const klant = invoice.klant || {};
  const items = invoice.items || [];

  const subtotal = items.reduce((acc, i) => acc + (i.aantal * i.prijs), 0);
  const tax = subtotal * BTW_RATE;
  const total = subtotal + tax;

  // ✅ Use factuurNummer (capital N) — fallback to _id if old invoice
  const factuurNummer = invoice.factuurNummer || invoice.factuurnummer || invoice._id || "-";
  const vervaldatum = addDays(invoice.datum, BETAALTERMIJN_DAGEN);

  return (
    <Document>
      <Page size="A4" style={styles.page}>

        {/* ── HEADER ── */}
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>{BEDRIJF.naam}</Text>
            <Text style={styles.companyDetail}>{BEDRIJF.adres}</Text>
            <Text style={styles.companyDetail}>{BEDRIJF.postcode} {BEDRIJF.plaats}</Text>
            <Text style={styles.companyDetail}>{BEDRIJF.email}</Text>
            <Text style={styles.companyDetail}>KvK: {BEDRIJF.kvk}</Text>
            <Text style={styles.companyDetail}>BTW: {BEDRIJF.btw}</Text>
          </View>

          <View style={styles.invoiceBlock}>
            <Text style={styles.invoiceTitle}>FACTUUR</Text>
            <View style={styles.metaRow}>
              <Text style={styles.invoiceMeta}>Factuurnummer</Text>
              <Text style={styles.invoiceMetaValue}>{factuurNummer}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.invoiceMeta}>Factuurdatum</Text>
              <Text style={styles.invoiceMetaValue}>{formatDate(invoice.datum)}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.invoiceMeta}>Vervaldatum</Text>
              <Text style={styles.invoiceMetaValue}>{vervaldatum}</Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        {/* ── BILL TO + PAYMENT INFO ── */}
        <View style={styles.billSection}>
          <View style={styles.billBlock}>
            <Text style={styles.billTitle}>Factureren aan</Text>
            <Text style={styles.billName}>{klant.naam || "-"}</Text>
            <Text style={styles.billDetail}>{klant.adres || ""}</Text>
            <Text style={styles.billDetail}>{klant.postcode || ""} {klant.woonplaats || ""}</Text>
            {klant.email ? <Text style={styles.billDetail}>{klant.email}</Text> : null}
            {klant.telefoon ? <Text style={styles.billDetail}>{klant.telefoon}</Text> : null}
          </View>

          <View style={styles.payBlock}>
            <Text style={styles.billTitle}>Betalingsgegevens</Text>
            <View style={styles.payRow}>
              <Text style={styles.payLabel}>IBAN</Text>
              <Text style={styles.payValue}>{BEDRIJF.iban}</Text>
            </View>
            <View style={styles.payRow}>
              <Text style={styles.payLabel}>T.n.v.</Text>
              <Text style={styles.payValue}>{BEDRIJF.naam}</Text>
            </View>
            <View style={styles.payRow}>
              <Text style={styles.payLabel}>Betaaltermijn</Text>
              <Text style={styles.payValue}>{BETAALTERMIJN_DAGEN} dagen</Text>
            </View>
            <View style={styles.payRow}>
              <Text style={styles.payLabel}>Kenmerk</Text>
              <Text style={styles.payValue}>{factuurNummer}</Text>
            </View>
          </View>
        </View>

        {/* ── TABLE ── */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, styles.colDesc]}>Beschrijving</Text>
            <Text style={[styles.tableHeaderText, styles.colNum]}>Aantal</Text>
            <Text style={[styles.tableHeaderText, styles.colNum]}>Prijs</Text>
            <Text style={[styles.tableHeaderText, styles.colNum]}>Subtotaal</Text>
          </View>

          {items.map((item, idx) => (
            <View
              key={idx}
              style={[styles.tableRow, idx % 2 !== 0 && styles.tableRowAlt]}
            >
              <Text style={styles.colDesc}>{item.beschrijving}</Text>
              <Text style={styles.colNum}>{item.aantal}</Text>
              <Text style={styles.colNum}>{euro(item.prijs)}</Text>
              <Text style={styles.colNum}>{euro(item.aantal * item.prijs)}</Text>
            </View>
          ))}
        </View>

        {/* ── TOTALS ── */}
        <View style={styles.totalsContainer}>
          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotaal (excl. BTW)</Text>
              <Text style={styles.totalValue}>{euro(subtotal)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>BTW ({(BTW_RATE * 100).toFixed(0)}%)</Text>
              <Text style={styles.totalValue}>{euro(tax)}</Text>
            </View>
            <View style={styles.totalDivider} />
            <View style={styles.grandTotalRow}>
              <Text style={styles.grandTotalLabel}>Totaal (incl. BTW)</Text>
              <Text style={styles.grandTotalValue}>{euro(total)}</Text>
            </View>
          </View>
        </View>

        {/* ── FOOTER ── */}
        <View style={styles.footer}>
          <View style={styles.footerDivider} />
          <Text style={styles.footerText}>
            Gelieve het totaalbedrag van {euro(total)} te voldoen binnen {BETAALTERMIJN_DAGEN} dagen o.v.v. {factuurNummer}
          </Text>
          <Text style={styles.footerText}>
            {BEDRIJF.naam} · {BEDRIJF.adres}, {BEDRIJF.postcode} {BEDRIJF.plaats} · KvK {BEDRIJF.kvk} · BTW {BEDRIJF.btw}
          </Text>
        </View>

      </Page>
    </Document>
  );
}