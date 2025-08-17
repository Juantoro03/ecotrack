import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import axios from "axios";

import "../css/perfil.css";

export default function Perfil() {
  // Puedes reemplazar este mock cargando del backend o de localStorage
  const mockUser = {
    nombre: "Carlos Rodríguez",
    puntos: 1200,
    telefono: "123456789",
    ciudad: "Monterrey",
    direccion: "Calle Mayor 1 223",
    email: "carlos@example.com",
  };

  const [user, setUser] = useState(mockUser);

useEffect(() => {
  const loadProfile = async () => {
    try {
      const token = localStorage.getItem("ecotrack:token");
      if (!token) {
        // opcional: si no hay token, redirige
        // navigate("/login");
        return;
      }

      // Si usas proxy de Vite, la URL puede ser relativa:
      const { data } = await axios.get("/api/me", {
        headers: { Authorization: `Bearer ${token}` }
      });


      // data = { nombre, apellido, email, telefono, ciudad, direccion, puntos }
      setUser({
        nombre: `${data.nombre} ${data.apellido}`.trim(),
        puntos: data.puntos ?? 0,
        telefono: data.telefono || "",
        ciudad: data.ciudad || "",
        direccion: data.direccion || "",
        email: data.email || ""
      });

      
     
    } catch (err) {
      // 401 => token inválido/ausente
      const msg = err?.response?.data?.error || err.message || "No se pudo cargar el perfil";
      console.error(msg);
      // opcional: navigate("/login");
    }
  };

  loadProfile();
}, []);

  return (
    <>
      <Header />
      <main className="pro-wrap">
        <div className="pro-card">
          <h1 className="pro-title">Perfil</h1>

          <div className="pro-header">
            <div className="pro-avatar" aria-hidden="true">
              {/* Avatar simple en SVG */}
              <svg viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="30" fill="#e6f4f1" />
                <circle cx="32" cy="26" r="10" fill="#ffd9b3" />
                <path d="M16 52c2-9 12-12 16-12s14 3 16 12" fill="#0e9e83" />
              </svg>
            </div>

            <div className="pro-name">
              <h2>{user.nombre}</h2>
              <p className="pro-points">{user.puntos} puntos</p>
            </div>
          </div>

          <ul className="pro-list">
            <li>
              <span className="label">Teléfono</span>
              <span className="value">{user.telefono || "-"}</span>
            </li>
            <li>
              <span className="label">Ciudad</span>
              <span className="value">{user.ciudad || "-"}</span>
            </li>
            <li>
              <span className="label">Dirección</span>
              <span className="value">{user.direccion || "-"}</span>
            </li>
            <li>
              <span className="label">Correo electrónico</span>
              <span className="value">{user.email || "-"}</span>
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}
