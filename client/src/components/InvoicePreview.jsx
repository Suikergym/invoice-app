// src/components/InvoicePreview.jsx
import React from "react";
import styled from "styled-components";

export default function InvoicePreview({ invoice }) {
  if (!invoice) return null; // Geen factuur beschikbaar

  const totaal = invoice.items?.reduce((acc, i) => acc + i.aantal * i.prijs, 0) || 0;

  return (
    <PreviewContainer>
      <p><strong>Klant:</strong> {invoice.klant.naam}</p>
      <p><strong>Datum:</strong> {invoice.datum}</p>

      <Table>
        <thead>
          <tr>
            <th>Beschrijving</th>
            <th>Aantal</th>
            <th>Prijs</th>
            <th>Subtotaal</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items?.map((item, idx) => (
            <tr key={idx}>
              <td>{item.beschrijving}</td>
              <td>{item.aantal}</td>
              <td>€ {item.prijs.toFixed(2)}</td>
              <td>€ {(item.aantal*item.prijs).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <p><strong>Totaal:</strong> € {totaal.toFixed(2)}</p>
    </PreviewContainer>
  );
}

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

  th, td {
    border: 1px solid #ccc;
    padding: 5px;
    text-align: left;
  }

  th {
    background-color: #e0f7fa;
  }
`;