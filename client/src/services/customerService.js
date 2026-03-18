const API_URL = "http://localhost:8080/api/customers";

/**
 * Haal alle klanten op
 */
export const fetchCustomers = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch customers");
  return res.json();
};

/**
 * Voeg een klant toe
 */
export const addCustomer = async (customer) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
  if (!res.ok) throw new Error("Failed to add customer");
  return res.json();
};

/**
 * Update een bestaande klant
 */
export const updateCustomer = async (id, customer) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
  if (!res.ok) throw new Error("Failed to update customer");
  return res.json();
};

/**
 * Verwijder een klant
 */
export const deleteCustomer = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete customer");
  return res.json();
};