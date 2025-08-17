import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/login.css";
import { login } from "../api/auth";
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Correo inválido.";
    if (form.password.length < 8) e.password = "Mínimo 8 caracteres.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(); setErrors(v);
    if (Object.keys(v).length) return;
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("¡Bienvenido de nuevo! 🎉");
      setTimeout(()=>{navigate("/inicio");},3000) 
    } catch (err) {
      const msg = err?.response?.data?.error || "Error al iniciar sesión";
      setErrors((x) => ({ ...x, server: msg }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card">
        {/* … tu cabecera/logo … */}
        <h1 className="title">EcoTrack</h1>
        <p className="subtitle">Inicia sesión para continuar</p>

        <form onSubmit={handleSubmit} noValidate>
          {errors.server && <small className="error">{errors.server}</small>}

          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" name="email" type="email"
              placeholder="tucorreo@ejemplo.com"
              value={form.email} onChange={handleChange}/>
            {errors.email && <small className="error">{errors.email}</small>}
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input id="password" name="password" type="password"
              placeholder="********"
              value={form.password} onChange={handleChange}/>
            {errors.password && <small className="error">{errors.password}</small>}
          </div>

          <div className="helpers">
            <Link className="link" to="/recover">¿Olvidaste tu contraseña?</Link>
          </div>

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Iniciar Sesión"}
          </button>

          <p className="register-tip">
            ¿No tienes una cuenta? <Link className="link" to="/register">Regístrate</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
