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

const MONTH_NAMES = [
  "gennaio",
  "febbraio",
  "marzo",
  "aprile",
  "maggio",
  "giugno",
  "luglio",
  "agosto",
  "settembre",
  "ottobre",
  "novembre",
  "dicembre",
];

export function formatPeriod(dateFrom, dateTo) {
  const [fromYear, fromMonth] = dateFrom.split("-");
  const [toYear, toMonth] = dateTo.split("-");
  const from = MONTH_NAMES[Number(fromMonth) - 1];
  const to = `${MONTH_NAMES[Number(toMonth) - 1]} ${toYear}`;
  if (fromYear !== toYear) {
    return `${from} ${fromYear} – ${to}`;
  }
  if (fromMonth === toMonth) {
    return to;
  }
  return `${from} – ${to}`;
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

export function getShortcutRange(shortcut, today = new Date()) {
  let date_from = "";
  const dayFromMonday = today.getDay() === 0 ? 6 : today.getDay() - 1;
  switch (shortcut) {
    case "today":
      date_from = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate(),
      );
      break;
    case "week":
      date_from = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - dayFromMonday,
      );
      break;
    case "month":
      date_from = new Date(today.getFullYear(), today.getMonth(), 1);
      break;
    case "year":
      date_from = new Date(today.getFullYear(), 0, 1);
      break;
  }

  return { date_from: toApiDate(date_from), date_to: toApiDate(today) };
}

export function toApiAmount(text, type) {
  let value = text.replaceAll(" ", "");

  if (value.includes(",")) {
    value = value.replaceAll(".", "");
    value = value.replace(",", ".");
  } else if (value.includes(".")) {
    const last = value.lastIndexOf(".");
    const decimals = value.slice(last + 1);
    if (decimals.length === 1 || decimals.length === 2) {
      value = value.slice(0, last).replaceAll(".", "") + "." + decimals;
    } else {
      value = value.replaceAll(".", "");
    }
  }

  if (type === "outflows") {
    value = "-" + value;
  }

  return value;
}

export function toInputAmount(amount) {
  if (amount.includes("-")) {
    amount = amount.replace("-", "");
  }
  return amount.replace(".", ",");
}
