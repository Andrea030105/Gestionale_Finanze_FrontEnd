const GENERIC_ERROR = {
  code: "unknown_error",
  message: "Qualcosa è andato storto. Riprova tra poco.",
  field: null,
};

export class ApiError extends Error {
  constructor(status, detail) {
    super(detail.message);
    this.status = status;
    this.code = detail.code;
    this.field = detail.field;
    this.detail = detail;
  }
}

export async function request(path, { method = "GET", body } = {}) {
  const response = await fetch(`/api${path}`, {
    method,
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const detail = data?.detail?.message ? data.detail : GENERIC_ERROR;
    throw new ApiError(response.status, detail);
  }

  return data;
}

export function register(data) {
  return request("/auth/register", { method: "POST", body: data });
}

export function login(data) {
  return request("/auth/login", { method: "POST", body: data });
}

export function getMe() {
  return request("/auth/me");
}

export function logout() {
  return request("/auth/logout", { method: "POST" });
}

function toQuery(params) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      value.forEach((item) => query.append(key, item));
    } else if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  }
  const text = query.toString();
  return text ? `?${text}` : "";
}

export function getDashboard(params) {
  return request(`/dashboard${toQuery(params)}`);
}

export function getTransactions(params = {}) {
  return request(`/transactions${toQuery(params)}`);
}

export function getCategories({ includeArchived = false } = {}) {
  return request(
    `/categories${toQuery({ include_archived: includeArchived })}`,
  );
}

export function getAccount() {
  return request("/account");
}

export function createTransaction(data) {
  return request("/transactions", { method: "POST", body: data });
}

export function updateTransaction(id, data) {
  return request(`/transactions/${id}`, { method: "PUT", body: data });
}

export function deleteTransaction(id) {
  return request(`/transactions/${id}`, { method: "DELETE" });
}
