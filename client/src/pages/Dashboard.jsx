import React, { useEffect, useState } from "react";
import * as invoiceService from "../services/invoiceService";
import styled from "styled-components";

export default function Dashboard() {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await invoiceService.fetchInvoices();
    setInvoices(data);
  };

  // 💰 Totale omzet
  const totalRevenue = invoices.reduce((acc, inv) => {
    const sum = inv.items.reduce((a, i) => a + i.aantal * i.prijs, 0);
    return acc + sum;
  }, 0);

  // 📊 Aantal facturen
  const totalInvoices = invoices.length;

  // 📅 Omzet per maand
  const revenuePerMonth = {};

  invoices.forEach(inv => {
    const month = inv.datum.slice(0, 7); // YYYY-MM
    const sum = inv.items.reduce((a, i) => a + i.aantal * i.prijs, 0);

    if (!revenuePerMonth[month]) {
      revenuePerMonth[month] = 0;
    }
    revenuePerMonth[month] += sum;
  });

  return (
    <Container>
      <h1>Dashboard</h1>

      <Card>
        <h2>Totale omzet</h2>
        <p>€ {totalRevenue.toFixed(2)}</p>
      </Card>

      <Card>
        <h2>Aantal facturen</h2>
        <p>{totalInvoices}</p>
      </Card>

      <Card>
        <h2>Omzet per maand</h2>
        {Object.entries(revenuePerMonth).map(([month, value]) => (
          <p key={month}>
            {month}: € {value.toFixed(2)}
          </p>
        ))}
      </Card>
    </Container>
  );
}

const Container = styled.div`
  max-width: 900px;
  margin: auto;
`;

const Card = styled.div`
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 10px;
`;