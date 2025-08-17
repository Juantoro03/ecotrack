import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/recover.css";
import { toast } from "react-toastify";
export default function Recover() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const validate = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate(email)) {
      setError("Ingresa un correo válido.");
      return;
    }
    setError("");

    // TODO: llamada real a tu backend, ej.:
    // await fetch("/api/auth/recover", { method: "POST", body: JSON.stringify({ email }) })

    setSent(true);
  };

  return (
    <div className="auth-wrap">
      <div className="card">
        <div className="logo">
          <div className="logo-circle"><span>Eco</span></div>
        </div>

        <h1 className="title">EcoTrack</h1>
        <p className="subtitle">Recupera el acceso a tu cuenta</p>

        {!sent ? (
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {error && <small className="error">{error}</small>}
            </div>

            <button className="btn" type="submit">
              Enviar enlace de recuperación
            </button>

            <div className="back">
              <Link className="link" to="/login">Volver al inicio de sesión</Link>
            </div>
          </form>
        ) : (
          <div className="success">
            <p>
              Si el correo <strong>{email}</strong> está registrado,
              te enviaremos un enlace para restablecer tu contraseña.
            </p>
            <div className="back">
              <Link className="link" to="/login">Volver al inicio de sesión</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
