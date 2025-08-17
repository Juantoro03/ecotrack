import { NavLink, Link } from "react-router-dom";
import { logout, isAuthenticated } from "../api/auth";
import { useNavigate } from "react-router-dom";
import "../css/header.css";
import { toast } from "react-toastify";

// Lee el rol desde el JWT (payload)
function getRoleFromToken() {
  const t = localStorage.getItem("ecotrack:token");
  if (!t) return null;
  try {
    const base64 = t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return payload?.rol || null; // "admin" | "user" ...
  } catch {
    return null;
  }
}

export default function Header() {
  const nav = useNavigate();
  const authed = isAuthenticated();
  const role = getRoleFromToken();
  const isAdmin = authed && role === "admin";

  const handleLogout = () => {
    logout();
    toast.success("Sesión cerrada correctamente, Adiós...👋");
    setTimeout(() => nav("/login"), 3300);
  };

  return (
    <header className="ec-header">
      <div className="ec-container">
        {/* Logo */}
        <Link className="ec-brand" to={isAdmin ? "/admin/solicitudes" : "/inicio"}>
          <div className="ec-logo">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="4"/>
              <path d="M20 36c6 2 18 2 24 0M24 26c3-5 13-5 16 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="ec-name">EcoTrack</span>
        </Link>

        {/* Nav (se oculta si es admin) */}
        {!isAdmin ? (
          <nav className="ec-nav">
            <NavLink to="/inicio"     className={({ isActive }) => "ec-link" + (isActive ? " active" : "")}>Inicio</NavLink>
            <NavLink to="/solicitar"  className={({ isActive }) => "ec-link" + (isActive ? " active" : "")}>Solicitar Recogida</NavLink>
            <NavLink to="/historial"  className={({ isActive }) => "ec-link" + (isActive ? " active" : "")}>Historial</NavLink>
          </nav>
        ):
        (<NavLink to="/admin/solicitudes"  className={({ isActive }) => "ec-link" + (isActive ? " active" : "")}>Solicitudes</NavLink>)
        }

        {/* Botón salir */}
        {authed && (
          <button className="logout" onClick={handleLogout} aria-label="Salir">
            Cerrar Sesión
          </button>
        )}

        {/* Icono usuario */}
        {authed ? (
          <Link to={isAdmin ? "/perfil" : "/perfil"} className="ec-user" aria-label="Perfil">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4"></circle>
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </Link>
        ) : (
          <Link to="/perfil" className="ec-user" aria-label="Perfil">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4"></circle>
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </Link>
        )}
      </div>
    </header>
  );
}
