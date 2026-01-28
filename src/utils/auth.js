const AUTH_FLAG = "tasktracker.auth";
const API_BASE = import.meta.env.VITE_API_URL || "";

export function setAuthFlag() {
  localStorage.setItem(AUTH_FLAG, "1");
}

export function clearAuthFlag() {
  localStorage.removeItem(AUTH_FLAG);
}

export function getAuthFlag() {
  return !!localStorage.getItem(AUTH_FLAG);
}

export async function loginRequest(email, password) {
  const res = await fetch(`${API_BASE}/api/v1/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const txt = await res.text();
    let parsed = null;
    try { parsed = JSON.parse(txt); } catch (e) {}
    throw parsed || { message: txt || res.statusText };
  }
  return true;
}

export async function logoutRequest() {
  const res = await fetch(`${API_BASE}/api/v1/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Logout failed");
  return true;
}
