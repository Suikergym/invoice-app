import React, { useState, useEffect } from "react";
import styled from "styled-components";
import InvoicePreview from "./InvoicePreview";

export default function InvoiceForm({ customers, onSave, editingInvoice, closeEdit }) {
  const [invoice, setInvoice] = useState({
    klant: "",
    datum: new Date().toISOString().slice(0, 10),
    items: [{ beschrijving: "", aantal: 1, prijs: 0 }],
  });

  useEffect(() => {
    if (editingInvoice) setInvoice(editingInvoice);
  }, [editingInvoice]);

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoice.items];
    newItems[index][field] = field === "aantal" || field === "prijs" ? Number(value) : value;
    setInvoice({ ...invoice, items: newItems });
  };

  const addItem = () =>
    setInvoice({
      ...invoice,
      items: [...invoice.items, { beschrijving: "", aantal: 1, prijs: 0 }],
    });

  const removeItem = (index) =>
    setInvoice({ ...invoice, items: invoice.items.filter((_, i) => i !== index) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSave(invoice);
      setInvoice({
        klant: "",
        datum: new Date().toISOString().slice(0, 10),
        items: [{ beschrijving: "", aantal: 1, prijs: 0 }],
      });
      if (editingInvoice && closeEdit) closeEdit();
      alert("Factuur succesvol opgeslagen!");
    } catch (err) {
      console.error("Error opslaan factuur:", err);
      alert("Er is een fout opgetreden bij het opslaan van de factuur.");
    }
  };

  // Huidige klantgegevens voor preview
  const selectedCustomer = customers.find((c) => c._id === invoice.klant);

  return (
    <FormContainer onSubmit={handleSubmit}>
      <h2>{editingInvoice ? "Factuur bewerken" : "Nieuwe Factuur"}</h2>

      <Label>Klant</Label>
      <Select
        value={invoice.klant}
        onChange={(e) => setInvoice({ ...invoice, klant: e.target.value })}
        required
      >
        <option value="">Selecteer een klant</option>
        {customers.map((c) => (
          <option key={c._id} value={c._id}>
            {c.naam} - {c.woonplaats}
          </option>
        ))}
      </Select>

      <Label>Datum</Label>
      <Input
        type="date"
        value={invoice.datum}
        onChange={(e) => setInvoice({ ...invoice, datum: e.target.value })}
        required
      />

      <h3>Items</h3>
      {invoice.items.map((item, index) => (
        <ItemRow key={index}>
          <Input
            type="text"
            placeholder="Beschrijving"
            value={item.beschrijving}
            onChange={(e) => handleItemChange(index, "beschrijving", e.target.value)}
            required
          />
          <Input
            type="number"
            min="1"
            value={item.aantal}
            onChange={(e) => handleItemChange(index, "aantal", e.target.value)}
            required
          />
          <Input
            type="number"
            min="0"
            value={item.prijs}
            onChange={(e) => handleItemChange(index, "prijs", e.target.value)}
            required
          />
          <RemoveButton type="button" onClick={() => removeItem(index)}>
            ×
          </RemoveButton>
        </ItemRow>
      ))}

      <AddButton type="button" onClick={addItem}>
        + Voeg item toe
      </AddButton>
      <SubmitButton type="submit">{editingInvoice ? "Update" : "Opslaan"}</SubmitButton>

      {/* ---------- LIVE PREVIEW ---------- */}
      <h3>Live Preview</h3>
      <InvoicePreview invoice={invoice} customer={selectedCustomer} />
    </FormContainer>
  );
}

// ---------- Styled Components ----------
const FormContainer = styled.form`
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 40px;
`;

const Label = styled.label`
  font-weight: bold;
  display: block;
  margin-top: 15px;
`;
const Input = styled.input`
  padding: 8px;
  margin: 5px 0;
  border-radius: 5px;
  border: 1px solid #ccc;
  width: 100%;
`;
const Select = styled.select`
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #ccc;
  width: 100%;
`;
const ItemRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  input {
    flex: 1;
  }
`;
const RemoveButton = styled.button`
  background: #f44336;
  border: none;
  color: #fff;
  border-radius: 5px;
  width: 35px;
  cursor: pointer;
  &:hover {
    background: #d32f2f;
  }
`;
const AddButton = styled.button`
  background: #00bcd4;
  color: #fff;
  border: none;
  padding: 8px 15px;
  margin-bottom: 20px;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #0097a7;
  }
`;
const SubmitButton = styled.button`
  background: #4caf50;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background: #388e3c;
  }
`;