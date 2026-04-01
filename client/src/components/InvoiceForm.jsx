import React, { useState, useEffect } from "react";
import styled from "styled-components";
import InvoicePreview from "./InvoicePreview";
import * as invoiceService from "../services/invoiceService";

const today = new Date().toISOString().slice(0, 10);

export default function InvoiceForm({
  customers = [],
  onSave,
  editingInvoice,
  closeEdit,
}) {
  const [invoice, setInvoice] = useState({
    klant: "",
    datum: today,
    items: [
      {
        beschrijving: "",
        aantal: 1,
        prijs: 0,
        serviceDatum: today,
      },
    ],
  });

  useEffect(() => {
    if (editingInvoice && customers.length > 0) {
      setInvoice({
        klant: editingInvoice.klant?.naam || "",
        datum: editingInvoice.datum?.slice(0, 10) || today,
        items: editingInvoice.items?.length
          ? editingInvoice.items.map((i) => ({
              beschrijving: i.beschrijving ?? "",
              aantal: i.aantal ?? 1,
              prijs: i.prijs ?? 0,
              serviceDatum: i.serviceDatum?.slice(0, 10) || today,
            }))
          : [
              {
                beschrijving: "",
                aantal: 1,
                prijs: 0,
                serviceDatum: today,
              },
            ],
      });
    }
  }, [editingInvoice, customers]);

  const selectedCustomer =
    customers.find((c) => c.naam === invoice.klant) || null;

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoice.items];

    newItems[index] = {
      ...newItems[index],
      [field]:
        field === "aantal" || field === "prijs"
          ? Number(value) || 0
          : value ?? "",
    };

    setInvoice({ ...invoice, items: newItems });
  };

  const addItem = () => {
    setInvoice({
      ...invoice,
      items: [
        ...invoice.items,
        {
          beschrijving: "",
          aantal: 1,
          prijs: 0,
          serviceDatum: today,
        },
      ],
    });
  };

  const removeItem = (index) => {
    setInvoice({
      ...invoice,
      items: invoice.items.filter((_, i) => i !== index),
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCustomer) {
      alert("Selecteer een klant");
      return;
    }

    const payload = {
      klant: {
        naam: selectedCustomer.naam,
        adres: selectedCustomer.adres,
        postcode: selectedCustomer.postcode,
        woonplaats: selectedCustomer.woonplaats,
        email: selectedCustomer.email,
        telefoon: selectedCustomer.telefoon,
      },
      datum: invoice.datum,
      items: invoice.items.map((i) => ({
        beschrijving: i.beschrijving ?? "",
        aantal: Number(i.aantal) || 0,
        prijs: Number(i.prijs) || 0,
        serviceDatum: i.serviceDatum ?? today,
      })),
    };

    try {
      if (editingInvoice) {
        await invoiceService.updateInvoice(
          editingInvoice._id,
          payload
        );
      } else {
        await invoiceService.addInvoice(payload);
      }

      alert("Factuur opgeslagen!");

      setInvoice({
        klant: "",
        datum: today,
        items: [
          {
            beschrijving: "",
            aantal: 1,
            prijs: 0,
            serviceDatum: today,
          },
        ],
      });

      if (onSave) onSave();
      if (closeEdit) closeEdit();
    } catch (err) {
      console.error("Error opslaan factuur:", err);
      alert("Er is een fout opgetreden: " + err.message);
    }
  };

  return (
    <FormContainer onSubmit={onSubmit}>
      <h2>{editingInvoice ? "Factuur bewerken" : "Nieuwe factuur"}</h2>

      {/* KLANT */}
      <Section>
        <SectionTitle>Klantgegevens</SectionTitle>

        <Select
          value={invoice.klant ?? ""}
          onChange={(e) =>
            setInvoice({ ...invoice, klant: e.target.value })
          }
        >
          <option value="">Selecteer klant</option>
          {customers.map((c) => (
            <option key={c._id} value={c.naam}>
              {c.naam}
            </option>
          ))}
        </Select>

        {selectedCustomer && (
          <CustomerBox>
            <div><strong>{selectedCustomer.naam}</strong></div>
            <div>{selectedCustomer.adres}</div>
            <div>
              {selectedCustomer.postcode} {selectedCustomer.woonplaats}
            </div>
            <div>{selectedCustomer.email}</div>
            <div>{selectedCustomer.telefoon}</div>
          </CustomerBox>
        )}
      </Section>

      {/* DATUM */}
      <Section>
        <SectionTitle>Datum</SectionTitle>
        <Input
          type="date"
          value={invoice.datum}
          onChange={(e) =>
            setInvoice({ ...invoice, datum: e.target.value })
          }
          required
        />
      </Section>

      {/* ITEMS */}
      <Section>
        <SectionTitle>Items</SectionTitle>

        {invoice.items.map((item, index) => (
          <ItemRow key={index}>
            {/* ✅ DATUM LINKS */}
            <Input
              type="date"
              value={item.serviceDatum ?? today}
              onChange={(e) =>
                handleItemChange(
                  index,
                  "serviceDatum",
                  e.target.value
                )
              }
              style={{ flex: "0 0 160px" }}
            />

            <Input
              placeholder="Beschrijving"
              value={item.beschrijving ?? ""}
              onChange={(e) =>
                handleItemChange(
                  index,
                  "beschrijving",
                  e.target.value
                )
              }
            />

            <Input
              type="number"
              placeholder="Aantal"
              value={item.aantal ?? 0}
              onChange={(e) =>
                handleItemChange(index, "aantal", e.target.value)
              }
              style={{ flex: "0 0 80px" }}
            />

            <Input
              type="number"
              placeholder="Prijs"
              value={item.prijs ?? 0}
              step="0.01"
              onChange={(e) =>
                handleItemChange(index, "prijs", e.target.value)
              }
              style={{ flex: "0 0 100px" }}
            />

            <RemoveButton
              type="button"
              onClick={() => removeItem(index)}
              disabled={invoice.items.length === 1}
            >
              ×
            </RemoveButton>
          </ItemRow>
        ))}

        <AddButton type="button" onClick={addItem}>
          + Item toevoegen
        </AddButton>
      </Section>

      {/* ACTIONS */}
      <Actions>
        {closeEdit && (
          <CancelButton type="button" onClick={closeEdit}>
            Annuleren
          </CancelButton>
        )}

        <SubmitButton type="submit">
          {editingInvoice ? "Update factuur" : "Factuur opslaan"}
        </SubmitButton>
      </Actions>

      {/* PREVIEW */}
      <h3>Live Preview</h3>
      <InvoicePreview
        invoice={invoice}
        customer={selectedCustomer}
      />
    </FormContainer>
  );
}

/* ---------- STYLES ---------- */

const FormContainer = styled.form`
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 40px;
`;

const Input = styled.input`
  padding: 8px;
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
  align-items: center;

  input {
    flex: 1;
  }
`;

const RemoveButton = styled.button`
  background: #f44336;
  border: none;
  color: white;
  border-radius: 5px;
  width: 35px;
  cursor: pointer;

  &:hover {
    background: #d32f2f;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const AddButton = styled.button`
  background: #00bcd4;
  color: white;
  border: none;
  padding: 8px 15px;
  margin-bottom: 20px;
  border-radius: 5px;
  cursor: pointer;
`;

const SubmitButton = styled.button`
  background: #4caf50;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
`;

const CancelButton = styled.button`
  background: white;
  color: #555;
  border: 1px solid #ccc;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
`;

const Section = styled.div`
  margin-bottom: 25px;
  padding: 15px;
  background: #fafafa;
  border-radius: 10px;
`;

const SectionTitle = styled.h3`
  margin-bottom: 10px;
  font-size: 14px;
  color: #555;
`;

const CustomerBox = styled.div`
  margin-top: 10px;
  padding: 10px;
  background: #eef6ff;
  border-radius: 8px;
  font-size: 13px;
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;