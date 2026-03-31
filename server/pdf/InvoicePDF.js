const React = require("react");
const {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} = require("@react-pdf/renderer");

// ─── Company defaults ─────────────────────────────────────────────────────────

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

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d)) return String(dateStr);

  return d.toLocaleDateString("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const addDays = (dateStr, days) => {
  const d = new Date(dateStr);
  if (isNaN(d)) return "-";
  d.setDate(d.getDate() + days);

  return d.toLocaleDateString("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const euro = (n) =>
  "€ " +
  Number(n).toLocaleString("nl-NL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const el = React.createElement;

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    padding: 50,
    color: "#1f2937",
    backgroundColor: "#ffffff",
  },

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
    marginBottom: 2,
  },

  invoiceBlock: {
    alignItems: "flex-end",
  },

  invoiceTitle: {
    fontSize: 26,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginBottom: 10,
  },

  metaRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 3,
    gap: 12,
  },

  metaLabel: {
    fontSize: 9,
    color: "#6b7280",
  },

  metaValue: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },

  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    marginBottom: 24,
  },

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
    marginBottom: 6,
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
    marginBottom: 2,
  },

  payBlock: {
    width: "45%",
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 4,
  },

  payRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },

  payLabel: {
    fontSize: 9,
    color: "#9ca3af",
  },

  payValue: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },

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

  colDate: {
    width: "18%",
    fontSize: 10,
    color: "#1f2937",
  },

  colDesc: {
    width: "42%",
    fontSize: 10,
    color: "#1f2937",
  },

  colNum: {
    width: "20%",
    textAlign: "right",
    fontSize: 10,
    color: "#1f2937",
  },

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
    paddingTop: 4,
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
    marginBottom: 3,
  },
});

// ─── Component ────────────────────────────────────────────────────────────────

function InvoicePDF({ invoice }) {
  const klant = invoice.klant || {};
  const items = invoice.items || [];

  const subtotal = items.reduce((acc, i) => acc + i.aantal * i.prijs, 0);

  const tax = subtotal * BTW_RATE;
  const total = subtotal + tax;

  const factuurNummer =
    invoice.factuurNummer ||
    invoice.factuurnummer ||
    String(invoice._id) ||
    "-";

  const vervaldatum = addDays(invoice.datum, BETAALTERMIJN_DAGEN);

  return el(
    Document,
    null,
    el(
      Page,
      { size: "A4", style: styles.page },

      // HEADER
      el(
        View,
        { style: styles.header },

        el(
          View,
          null,
          el(Text, { style: styles.companyName }, BEDRIJF.naam),
          el(Text, { style: styles.companyDetail }, BEDRIJF.adres),
          el(
            Text,
            { style: styles.companyDetail },
            `${BEDRIJF.postcode} ${BEDRIJF.plaats}`,
          ),
          el(Text, { style: styles.companyDetail }, BEDRIJF.email),
          el(Text, { style: styles.companyDetail }, `KvK: ${BEDRIJF.kvk}`),
          el(Text, { style: styles.companyDetail }, `BTW: ${BEDRIJF.btw}`),
        ),

        el(
          View,
          { style: styles.invoiceBlock },
          el(Text, { style: styles.invoiceTitle }, "FACTUUR"),
          el(
            View,
            { style: styles.metaRow },
            el(Text, { style: styles.metaLabel }, "Factuurnummer"),
            el(Text, { style: styles.metaValue }, factuurNummer),
          ),
          el(
            View,
            { style: styles.metaRow },
            el(Text, { style: styles.metaLabel }, "Factuurdatum"),
            el(Text, { style: styles.metaValue }, formatDate(invoice.datum)),
          ),
          el(
            View,
            { style: styles.metaRow },
            el(Text, { style: styles.metaLabel }, "Vervaldatum"),
            el(Text, { style: styles.metaValue }, vervaldatum),
          ),
        ),
      ),

      el(View, { style: styles.divider }),

      // BILLING
      el(
        View,
        { style: styles.billSection },

        el(
          View,
          { style: styles.billBlock },
          el(Text, { style: styles.billTitle }, "FACTUREREN AAN"),
          el(Text, { style: styles.billName }, klant.naam || "-"),
          el(Text, { style: styles.billDetail }, klant.adres || ""),
          el(
            Text,
            { style: styles.billDetail },
            `${klant.postcode || ""} ${klant.woonplaats || ""}`,
          ),
          klant.email
            ? el(Text, { style: styles.billDetail }, klant.email)
            : null,
          klant.telefoon
            ? el(Text, { style: styles.billDetail }, klant.telefoon)
            : null,
        ),

        el(
          View,
          { style: styles.payBlock },
          el(Text, { style: styles.billTitle }, "BETALINGSGEGEVENS"),
          el(
            View,
            { style: styles.payRow },
            el(Text, { style: styles.payLabel }, "IBAN"),
            el(Text, { style: styles.payValue }, BEDRIJF.iban),
          ),
          el(
            View,
            { style: styles.payRow },
            el(Text, { style: styles.payLabel }, "T.n.v."),
            el(Text, { style: styles.payValue }, BEDRIJF.naam),
          ),
          el(
            View,
            { style: styles.payRow },
            el(Text, { style: styles.payLabel }, "Betaaltermijn"),
            el(
              Text,
              { style: styles.payValue },
              `${BETAALTERMIJN_DAGEN} dagen`,
            ),
          ),
          el(
            View,
            { style: styles.payRow },
            el(Text, { style: styles.payLabel }, "Kenmerk"),
            el(Text, { style: styles.payValue }, factuurNummer),
          ),
        ),
      ),

      // TABLE
      el(
        View,
        { style: styles.table },

        el(
          View,
          { style: styles.tableHeader },
          el(
            Text,
            { style: [styles.tableHeaderText, styles.colDate] },
            "Datum",
          ),
          el(
            Text,
            { style: [styles.tableHeaderText, styles.colDesc] },
            "Beschrijving",
          ),
          el(
            Text,
            { style: [styles.tableHeaderText, styles.colNum] },
            "Aantal",
          ),
          el(Text, { style: [styles.tableHeaderText, styles.colNum] }, "Prijs"),
        ),

        ...items.map((item, idx) =>
          el(
            View,
            {
              style: [styles.tableRow, idx % 2 !== 0 ? styles.tableRowAlt : {}],
              key: idx,
            },
            el(Text, { style: styles.colDate }, formatDate(invoice.datum)),
            el(Text, { style: styles.colDesc }, item.beschrijving),
            el(Text, { style: styles.colNum }, String(item.aantal)),
            el(Text, { style: styles.colNum }, euro(item.prijs)),
          ),
        ),
      ),

      // TOTALS
      el(
        View,
        { style: styles.totalsContainer },
        el(
          View,
          { style: styles.totalsBox },
          el(
            View,
            { style: styles.totalRow },
            el(Text, { style: styles.totalLabel }, "Subtotaal (excl. BTW)"),
            el(Text, { style: styles.totalValue }, euro(subtotal)),
          ),
          el(
            View,
            { style: styles.totalRow },
            el(
              Text,
              { style: styles.totalLabel },
              `BTW (${(BTW_RATE * 100).toFixed(0)}%)`,
            ),
            el(Text, { style: styles.totalValue }, euro(tax)),
          ),
          el(View, { style: styles.totalDivider }),
          el(
            View,
            { style: styles.grandTotalRow },
            el(Text, { style: styles.grandTotalLabel }, "Totaal (incl. BTW)"),
            el(Text, { style: styles.grandTotalValue }, euro(total)),
          ),
        ),
      ),

      // FOOTER
      el(
        View,
        { style: styles.footer },
        el(View, { style: styles.footerDivider }),
        el(
          Text,
          { style: styles.footerText },
          `Gelieve ${euro(total)} te voldoen binnen ${BETAALTERMIJN_DAGEN} dagen o.v.v. ${factuurNummer}`,
        ),
        el(
          Text,
          { style: styles.footerText },
          `${BEDRIJF.naam} · ${BEDRIJF.adres}, ${BEDRIJF.postcode} ${BEDRIJF.plaats} · KvK ${BEDRIJF.kvk} · BTW ${BEDRIJF.btw}`,
        ),
      ),
    ),
  );
}

module.exports = InvoicePDF;
