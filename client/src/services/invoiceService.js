const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

console.log("API_URL:", API_URL);

// ─── helpers ────────────────────────────────────────────────────────────────

const handleResponse = async (res) => {
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      data?.error || data?.message || `HTTP ${res.status}`;

    console.error("API ERROR:", data);

    throw new Error(message);
  }

  return data;
};

const jsonFetch = (url, options = {}) =>
  fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  }).then(handleResponse);

// ─── invoices ────────────────────────────────────────────────────────────────

export const fetchInvoices = () =>
  jsonFetch(`${API_URL}/invoices`);

export const fetchInvoice = (id) =>
  jsonFetch(`${API_URL}/invoices/${id}`);

export const addInvoice = (invoice) => {
  console.log("API_URL:", API_URL);
  console.log(
    "addInvoice payload:",
    JSON.stringify(invoice, null, 2)
  );

  return jsonFetch(`${API_URL}/invoices`, {
    method: "POST",
    body: JSON.stringify(invoice),
  });
};

export const updateInvoice = (id, invoice) => {
  console.log("API_URL:", API_URL);
  console.log(
    "updateInvoice payload:",
    JSON.stringify(invoice, null, 2)
  );

  return jsonFetch(`${API_URL}/invoices/${id}`, {
    method: "PUT",
    body: JSON.stringify(invoice),
  });
};

export const deleteInvoice = (id) =>
  jsonFetch(`${API_URL}/invoices/${id}`, {
    method: "DELETE",
  });

export const sendInvoice = (id, email) =>
  jsonFetch(`${API_URL}/invoices/${id}/send`, {
    method: "POST",
    body: JSON.stringify({ email }),
  });