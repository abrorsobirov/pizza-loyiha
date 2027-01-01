const KEY = "admin-token";
let token = "";
try {
  token = sessionStorage.getItem(KEY) ?? "";
} catch {
  // Xotira yopiq bo'lsa, har safar parol so'raladi
}

export const hasToken = () => Boolean(token);

export function setToken(value) {
  token = value;
  try {
    sessionStorage.setItem(KEY, value);
  } catch {
    // e'tiborsiz
  }
}

export async function api(path, method = "GET", body) {
  let response;
  try {
    response = await fetch(`/api/admin${path}`, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Internet aloqasini tekshiring");
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);
  if (response.status === 401 && path !== "/login") {
    setToken("");
    window.dispatchEvent(new Event("logout"));
  }
  if (!response.ok || !data) throw new Error(data?.error ?? "Xatolik yuz berdi");
  return data;
}

export const sum = (value) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0so'm`;
