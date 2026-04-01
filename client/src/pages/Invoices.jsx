import React, { useState, useEffect } from "react";
import InvoiceForm from "../components/InvoiceForm";
import InvoicePreview from "../components/InvoicePreview";
import InvoicePDF from "../components/InvoicePDF";
import * as customerService from "../services/customerService";
import * as invoiceService from "../services/invoiceService";
import styled from "styled-components";

export default function Invoices() {
  const [customers, setCustomers] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [editingInvoice, setEditingInvoice] = useState(null);

  const loadData = async () => {
    try {
      const custs = await customerService.fetchCustomers();
      const invs = await invoiceService.fetchInvoices();

      // ✅ normalize data (BELANGRIJK voor serviceDatum)
      const normalized = invs.map((inv) => ({
        ...inv,
        items: (inv.items || []).map((i) => ({
          ...i,
          serviceDatum: i.serviceDatum || null,
        })),
      }));

      setCustomers(custs);
      setInvoices(normalized);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaved = async () => {
    await loadData();
    setEditingInvoice(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Weet je zeker dat je deze factuur wilt verwijderen?")) {
      await invoiceService.deleteInvoice(id);
      await loadData();
    }
  };

  const downloadInvoice = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/invoices/${id}/download`,
        { method: "POST" }
      );

      const data = await res.json();

      const link = document.createElement("a");
      link.href = `http://localhost:8080/invoices/${data.fileName}`;
      link.download = data.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Download error:", err);
    }
  };

  return (
    <PageContainer>
      <h1>Facturen</h1>

      <InvoiceForm
        customers={customers}
        onSave={handleSaved}
        editingInvoice={editingInvoice}
        closeEdit={() => setEditingInvoice(null)}
      />

      <InvoiceList>
        {invoices.length === 0 && <p>Geen facturen gevonden.</p>}

        {invoices.map((inv) => (
          <InvoiceCard key={inv._id}>
            <InvoicePreview invoice={inv} />

            <ButtonGroup>
              <EditButton
                onClick={() => {
                  setEditingInvoice(inv);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Bewerken
              </EditButton>

              <DeleteButton onClick={() => handleDelete(inv._id)}>
                Verwijderen
              </DeleteButton>

              <DownloadButton onClick={() => downloadInvoice(inv._id)}>
                Download PDF
              </DownloadButton>

              <MailButton
                onClick={async () => {
                  const email = prompt("Naar welk emailadres?");
                  if (!email) return;
                  try {
                    await invoiceService.sendInvoice(inv._id, email);
                    alert("Factuur verzonden!");
                  } catch (err) {
                    alert("Mail mislukt: " + err.message);
                  }
                }}
              >
                Mail
              </MailButton>
            </ButtonGroup>
          </InvoiceCard>
        ))}
      </InvoiceList>
    </PageContainer>
  );
}

// ---------- Styled Components ----------
const PageContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
`;

const InvoiceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 40px;
`;

const InvoiceCard = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
  flex-wrap: wrap;
`;

const EditButton = styled.button`
  background: #ffc107;
  border: none;
  color: #fff;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #e0a800;
  }
`;

const DeleteButton = styled.button`
  background: #f44336;
  border: none;
  color: #fff;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #d32f2f;
  }
`;

const DownloadButton = styled.button`
  background: #2196f3;
  border: none;
  color: #fff;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #1976d2;
  }
`;

const MailButton = styled.button`
  background: #9c27b0;
  border: none;
  color: #fff;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #7b1fa2;
  }
`;