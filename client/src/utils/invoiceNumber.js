export const generateInvoiceNumber = (lastNumber) => {
  const year = new Date().getFullYear();

  if (!lastNumber) return `${year}-0001`;

  const [lastYear, num] = lastNumber.split("-");

  const nextNumber =
    lastYear === String(year)
      ? String(Number(num) + 1).padStart(4, "0")
      : "0001";

  return `${year}-${nextNumber}`;
};