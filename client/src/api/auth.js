import api from "./http";

export async function login(email, password) {
  const { data } = await api.post("/auth/login", { email, password });
  localStorage.setItem("ecotrack:token", data.token);
  return data;
}
export function logout() {
  localStorage.removeItem("ecotrack:token");
}
export function isAuthenticated() {
  return !!localStorage.getItem("ecotrack:token");
}
export async function me() {
  const { data } = await api.get("/me");
  return data;
}
