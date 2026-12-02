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
