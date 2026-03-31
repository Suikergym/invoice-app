import { useState, useEffect } from "react";
import { toISODate } from "../utils/date";
import { generateInvoiceNumber } from "../utils/invoiceNumber";

export const useInvoice = ({ editingInvoice, onSave, closeEdit }) => {
  const createEmptyInvoice = () => ({
    klant: "",
    datum: toISODate(),
    nummer: "",
    items: [
      {
        datum: toISODate(),
        beschrijving: "",
        aantal: 1,
        prijs: 0,
      },
    ],
  });

  const [invoice, setInvoice] = useState(createEmptyInvoice());

  useEffect(() => {
    if (editingInvoice) {
      setInvoice({
        ...editingInvoice,
        items:
          editingInvoice.items?.length > 0
            ? editingInvoice.items
            : createEmptyInvoice().items,
      });
    }
  }, [editingInvoice]);

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoice.items];

    newItems[index] = {
      ...newItems[index],
      [field]:
        field === "aantal" || field === "prijs"
          ? Number(value)
          : value,
    };

    setInvoice({ ...invoice, items: newItems });
  };

  const addItem = () => {
    setInvoice({
      ...invoice,
      items: [
        ...invoice.items,
        {
          datum: toISODate(),
          beschrijving: "",
          aantal: 1,
          prijs: 0,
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

  const handleSubmit = async (lastInvoiceNumber) => {
    const newNumber = generateInvoiceNumber(lastInvoiceNumber);

    const invoiceToSave = {
      ...invoice,
      nummer: newNumber,
    };

    await onSave(invoiceToSave);

    setInvoice(createEmptyInvoice());

    if (editingInvoice && closeEdit) closeEdit();

    return {
      fileName: `Factuur ${newNumber}`,
      invoice: invoiceToSave,
    };
  };

  return {
    invoice,
    setInvoice,
    handleItemChange,
    addItem,
    removeItem,
    handleSubmit,
  };
};