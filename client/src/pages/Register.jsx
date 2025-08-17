import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/register.css";
import { toast } from "react-toastify";


export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombreCompleto: "",
    telefono: "",
    direccion: "",
    ciudad: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // opcional: trim en tiempo real para evitar espacios accidentales
    const v = name === "email" ? value.trim() : value;
    setForm((f) => ({ ...f, [name]: v }));
  };

  const validate = () => {
    const e = {};
    if (!form.nombreCompleto.trim())
      e.nombreCompleto = "Ingresa tu nombre completo.";
    if (!/^\d{7,15}$/.test(form.telefono))
      e.telefono = "Ingresa un teléfono válido (solo números).";
    if (!form.direccion.trim()) e.direccion = "Ingresa tu dirección.";
    if (!form.ciudad.trim()) e.ciudad = "Ingresa tu ciudad.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Correo inválido.";
    if (form.password.length < 8)
      e.password = "La contraseña debe tener mínimo 8 caracteres.";
    return e; // importante
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    try {
      setLoading(true);
      console.log(form)

      await axios.post("/api/auth/register", {
        nombreCompleto: form.nombreCompleto.trim(),
        telefono: form.telefono.trim(),
        direccion: form.direccion.trim(),
        ciudad: form.ciudad.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      toast.success("Registro exitoso 🎉");
      setTimeout(() => {navigate("/login");}, 3000);
    } catch (err) {
      console.error(err);
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Ocurrió un error al registrar el usuario";
      alert(`Error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card">
        <div className="logo">
          <div className="logo-circle">
            <span>Eco</span>
          </div>
        </div>

        <h1 className="title">Únete a EcoTrack</h1>
        <p className="subtitle">Crea tu cuenta para comenzar a reciclar</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <input
              id="nombreCompleto"
              name="nombreCompleto"
              type="text"
              placeholder="Tu nombre completo"
              value={form.nombreCompleto}
              onChange={handleChange}
            />
            {errors.nombreCompleto && (
              <small className="error">{errors.nombreCompleto}</small>
            )}
          </div>

          <div className="field">
            <input
              id="telefono"
              name="telefono"
              type="text"
              placeholder="Número de teléfono"
              value={form.telefono}
              onChange={handleChange}
            />
            {errors.telefono && (
              <small className="error">{errors.telefono}</small>
            )}
          </div>

          <div className="field">
            <input
              id="direccion"
              name="direccion"
              type="text"
              placeholder="Tu dirección"
              value={form.direccion}
              onChange={handleChange}
            />
            {errors.direccion && (
              <small className="error">{errors.direccion}</small>
            )}
          </div>

          <div className="field">
            <input
              id="ciudad"
              name="ciudad"
              type="text"
              placeholder="Tu ciudad"
              value={form.ciudad}
              onChange={handleChange}
            />
            {errors.ciudad && <small className="error">{errors.ciudad}</small>}
          </div>

          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="tucorreo@ejemplo.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <small className="error">{errors.email}</small>}
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && (
              <small className="error">{errors.password}</small>
            )}
          </div>

          <div className="check">
            <label>
              ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
            </label>
          </div>

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Creando..." : "Crear Cuenta"}
          </button>
        </form>
      </div>
    </div>
  );
}
