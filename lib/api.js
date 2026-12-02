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
