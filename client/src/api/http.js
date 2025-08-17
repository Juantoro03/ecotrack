import axios from "axios";

const api = axios.create({ baseURL: "/api" });

// → agrega el JWT a cada petición
api.interceptors.request.use((config) => {
  const t = localStorage.getItem("ecotrack:token");
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});

// → si el token vence, te manda al login
api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401) {
      localStorage.removeItem("ecotrack:token");
      if (!location.pathname.startsWith("/login")) location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
