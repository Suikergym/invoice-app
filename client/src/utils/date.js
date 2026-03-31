export const toISODate = (date = new Date()) => {
  return new Date(date).toISOString().slice(0, 10);
};

export const formatDate = (date) => {
  const d = new Date(date);
  const dag = String(d.getDate()).padStart(2, "0");
  const maand = String(d.getMonth() + 1).padStart(2, "0");
  const jaar = d.getFullYear();

  return `${dag}-${maand}-${jaar}`;
};