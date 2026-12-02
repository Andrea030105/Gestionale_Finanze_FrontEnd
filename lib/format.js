const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  useGrouping: "always",
});

const signedEuro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  useGrouping: "always",
  signDisplay: "exceptZero",
});

export function formatEuro(amount, { signed = false } = {}) {
  return (signed ? signedEuro : euro).format(amount);
}

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

export function toApiDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getPeriodRange(period) {
  const today = new Date();
  let date_from = "";
  switch (period) {
    case "1m":
      date_from = new Date(today.getFullYear(), today.getMonth(), 1);
      break;
    case "3m":
      date_from = new Date(today.getFullYear(), today.getMonth() - 2, 1);
      break;
    case "6m":
      date_from = new Date(today.getFullYear(), today.getMonth() - 5, 1);
      break;
    case "1y":
      date_from = new Date(today.getFullYear(), 0, 1);
  }

  return { date_from: toApiDate(date_from), date_to: toApiDate(today) };
}
