import React, { useState, useEffect } from "react";
import InvoiceForm from "../components/InvoiceForm";
import InvoicePreview from "../components/InvoicePreview";
import InvoicePDF from "../components/InvoicePDF";
import { PDFDownloadLink } from "@react-pdf/renderer";
import * as customerService from "../services/customerService";
import * as invoiceService from "../services/invoiceService";
import styled from "styled-components";

export default function Invoices() {
  const [customers, setCustomers] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [editingInvoice, setEditingInvoice] = useState(null);

  // ---------- Data laden ----------
  const loadData = async () => {
    try {
      const custs = await customerService.fetchCustomers();
      const invs = await invoiceService.fetchInvoices();
      setCustomers(custs);
      setInvoices(invs);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ---------- Handlers ----------
  const handleAdd = async (invoice) => {
    await invoiceService.addInvoice(invoice);
    await loadData();
  };

  const handleUpdate = async (id, invoice) => {
    console.log("line 38");
    await invoiceService.updateInvoice(id, invoice);
    setEditingInvoice(null);
    await loadData();
  };

  const handleDelete = async (id) => {
    console.log("line 38");
    if (window.confirm("Weet je zeker dat je deze factuur wilt verwijderen?")) {
      await invoiceService.deleteInvoice(id);
      await loadData();
    }
  };

  const downloadInvoice = async (id) => {
  try {
    const res = await fetch(`http://localhost:8080/api/invoices/${id}/download`, {
      method: "POST"
    });
    const data = await res.json();

    // Download PDF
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

      {/* Formulier + live preview */}
      <InvoiceForm
        customers={customers}
        onSave={
          editingInvoice
            ? (inv) => handleUpdate(editingInvoice._id, inv)
            : handleAdd
        }
        editingInvoice={editingInvoice}
        closeEdit={() => (null)}
      />

      {/* Lijst van opgeslagen facturen */}
      <InvoiceList>
        {invoices.length === 0 && <p>Geen facturen gevonden.</p>}

        {invoices.map((inv) => (
          <InvoiceCard key={inv._id}>
            {/* Preview van opgeslagen factuur */}
            <InvoicePreview invoice={inv} />

            {/* Buttons */}
            <ButtonGroup>
              <EditButton onClick={() => setEditingInvoice(inv)}>
                Edit
              </EditButton>
              <DeleteButton onClick={() => handleDelete(inv._id)}>
                Delete
              </DeleteButton>
              <button onClick={() => downloadInvoice(inv._id)}>
                Download PDF
              </button>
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
