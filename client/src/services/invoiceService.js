import InvoiceForm from "../components/InvoiceForm";

const API_URL = "/api/invoices";

export const fetchInvoices = async () => {
  const res = await fetch("http://localhost:8080/api/invoices");
  if (!res.ok) throw new Error("Failed to fetch invoices");
  return res.json();
};

export const addInvoice = async (invoice) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(invoice)
  });
  if (!res.ok) throw new Error("Failed to add invoice");
  return res.json();
};

export const updateInvoice = async (id, invoice) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(invoice)
  });
  if (!res.ok) throw new Error("Failed to update invoice");
  return res.json();
};

export const deleteInvoice = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete invoice");
  return res.json();
};