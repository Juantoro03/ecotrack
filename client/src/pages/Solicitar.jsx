import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import axios from "axios";
import "../css/solicitar.css";
import { toast } from "react-toastify";

// Usa value (para backend) y label (para UI)
const FRANJAS = [
  { value: "Manana", label: "Mañana (8:00 – 12:00)" },
  { value: "Tarde",  label: "Tarde (12:00 – 16:00)" },
  { value: "Noche",  label: "Noche (16:00 – 20:00)" },
];

export default function Solicitar() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fecha: "",
    franja: FRANJAS[0].value, // <- guarda el value compatible con el ENUM
    direccion: "",
    ciudad: "",
    postal: "",
    materiales: {
      papel: false,
      plastico: false,
      vidrio: false,
      metal: false,
      electronicos: false,
    },
    notas: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleMatChange = (e) => {
    const { name, checked } = e.target;
    setForm((f) => ({
      ...f,
      materiales: { ...f.materiales, [name]: checked },
    }));
  };

  const validate = () => {
    const e = {};
    if (!form.fecha) e.fecha = "Selecciona una fecha.";
    if (!form.direccion.trim()) e.direccion = "Ingresa la dirección.";
    if (!form.ciudad.trim()) e.ciudad = "Ingresa la ciudad.";
    if (!/^[0-9A-Za-z\- ]{3,10}$/.test(form.postal.trim()))
      e.postal = "Código postal inválido.";
    const alguno =
      form.materiales.papel ||
      form.materiales.plastico ||
      form.materiales.vidrio ||
      form.materiales.metal ||
      form.materiales.electronicos;
    if (!alguno) e.materiales = "Selecciona al menos un material.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    try {
      const token = localStorage.getItem("ecotrack:token"); // <-- JWT
      await axios.post(
        "/api/solicitudes",
        {
          fecha: form.fecha,
          franja: form.franja,        // "Manana" | "Tarde" | "Noche"
          direccion: form.direccion,
          ciudad: form.ciudad,
          postal: form.postal,
          notas: form.notas,
          materiales: form.materiales // {papel:true, ...}
        },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        }
      );

      toast.success("Registro exitoso 🎉");
      setTimeout(() => {navigate("/historial");}, 3000); // Espera 1 segundo
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        "Error al crear solicitud";
      alert(msg);
    }
  };

  return (
    <>
      <Header />
      <main className="sol-wrap">
        <div className="sol-card">
          <h1>Solicitar Recogida de Reciclaje</h1>
          <p className="subtitle">
            Completa el formulario para programar una recogida de materiales reciclables.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="fecha">Fecha de recogida</label>
                <input
                  id="fecha"
                  name="fecha"
                  type="date"
                  value={form.fecha}
                  onChange={handleChange}
                />
                {errors.fecha && <small className="error">{errors.fecha}</small>}
              </div>

              <div className="field">
                <label htmlFor="franja">Hora de recogida</label>
                <select
                  id="franja"
                  name="franja"
                  value={form.franja}
                  onChange={handleChange}
                >
                  {FRANJAS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="direccion">Dirección de recogida</label>
              <input
                id="direccion"
                name="direccion"
                type="text"
                placeholder="Calle 123 #45-67, Apt 101"
                value={form.direccion}
                onChange={handleChange}
              />
              {errors.direccion && <small className="error">{errors.direccion}</small>}
            </div>

            <div className="grid-2">
              <div className="field">
                <label htmlFor="ciudad">Ciudad</label>
                <input
                  id="ciudad"
                  name="ciudad"
                  type="text"
                  value={form.ciudad}
                  onChange={handleChange}
                />
                {errors.ciudad && <small className="error">{errors.ciudad}</small>}
              </div>

              <div className="field">
                <label htmlFor="postal">Código postal</label>
                <input
                  id="postal"
                  name="postal"
                  type="text"
                  placeholder="Ej: 630001"
                  value={form.postal}
                  onChange={handleChange}
                />
                {errors.postal && <small className="error">{errors.postal}</small>}
              </div>
            </div>

            <div className="field">
              <label>Materiales a recoger</label>
              <div className="checks">
                <label className="check">
                  <input
                    type="checkbox"
                    name="papel"
                    checked={form.materiales.papel}
                    onChange={handleMatChange}
                  />
                  Papel/Cartón
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    name="plastico"
                    checked={form.materiales.plastico}
                    onChange={handleMatChange}
                  />
                  Plástico
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    name="vidrio"
                    checked={form.materiales.vidrio}
                    onChange={handleMatChange}
                  />
                  Vidrio
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    name="metal"
                    checked={form.materiales.metal}
                    onChange={handleMatChange}
                  />
                  Metal
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    name="electronicos"
                    checked={form.materiales.electronicos}
                    onChange={handleMatChange}
                  />
                  Electrónicos
                </label>
              </div>
              {errors.materiales && <small className="error">{errors.materiales}</small>}
            </div>

            <div className="field">
              <label htmlFor="notas">Notas adicionales</label>
              <textarea
                id="notas"
                name="notas"
                rows="5"
                placeholder="Instrucciones especiales, cantidad aproximada, etc."
                value={form.notas}
                onChange={handleChange}
              />
            </div>

            <div className="actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => navigate("/inicio")}
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                Solicitar Recogida
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
