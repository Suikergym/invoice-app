import React from "react";
import styled from "styled-components";

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date)) return "";
  const day   = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year  = date.getFullYear();
  return `${day}-${month}-${year}`;
};

export default function InvoicePreview({ invoice }) {
  if (!invoice) return null;

  const totaal =
    invoice.items?.reduce(
      (acc, i) =>
        acc +
        (Number(i.aantal) || 0) * (Number(i.prijs) || 0),
      0
    ) || 0;

  return (
    <PreviewContainer>
      <p><strong>Klant:</strong> {invoice.klant?.naam || ""}</p>

      <p>
        <strong>Factuurdatum:</strong>{" "}
        {formatDate(invoice.datum)}
      </p>

      <Table>
        <thead>
          <tr>
            <th>Datum</th>
            <th>Beschrijving</th>
            <th>Aantal</th>
            <th>Prijs</th>
            <th>Subtotaal</th>
          </tr>
        </thead>

        <tbody>
          {invoice.items?.map((item, idx) => (
            <tr key={idx}>
              <td>{formatDate(item.serviceDatum)}</td>

              <td>{item.beschrijving || ""}</td>

              <td>{item.aantal || 0}</td>

              <td>
                € {(Number(item.prijs) || 0).toFixed(2)}
              </td>

              <td>
                €
                {(
                  (item.aantal || 0) *
                  (Number(item.prijs) || 0)
                ).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <p>
        <strong>Totaal:</strong> € {totaal.toFixed(2)}
      </p>
    </PreviewContainer>
  );
}

/* ---------- STYLES ---------- */

const PreviewContainer = styled.div`
  background: #f9f9f9;
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 10px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
  margin-bottom: 10px;

  th,
  td {
    border: 1px solid #ccc;
    padding: 5px;
    text-align: left;
  }

  th {
    background-color: #e0f7fa;
  }
`;