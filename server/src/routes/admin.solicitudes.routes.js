import { Router } from "express";
import { protect, requireRole } from "../auth.js";
import Solicitud from "../models/Solicitud.js";
import Usuario from "../models/Usuario.js";

const r = Router();

// Solo admins
r.use(protect, requireRole("admin"));

// helper nombres materiales
function mats(s) {
  const a = [];
  if (s.mat_papel) a.push("Papel/Cartón");
  if (s.mat_plastico) a.push("Plástico");
  if (s.mat_vidrio) a.push("Vidrio");
  if (s.mat_metal) a.push("Metal");
  if (s.mat_electronicos) a.push("Electrónicos");
  return a;
}

// GET listado admin
r.get("/", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit || "20"), 100);
  const offset = parseInt(req.query.offset || "0");
  const where = {};
  const est = String(req.query.estado || "").toLowerCase();
  if (["pendiente", "programado", "completado", "cancelado"].includes(est)) {
    where.estado = est;
  }
  try {
    const items = await Solicitud.findAll({
      where,
      include: [{ model: Usuario, as: "usuario", attributes: ["id","nombre","apellido","email"] }],
      order: [["fecha_programada", "DESC"]],
      limit, offset
    });
    const count = await Solicitud.count({ where });

    const data = items.map(s => ({
      id: s.id,
      usuario: {
        id: s.usuario?.id,
        nombre: `${s.usuario?.nombre ?? ""} ${s.usuario?.apellido ?? ""}`.trim(),
        email: s.usuario?.email || ""
      },
      fecha: s.fecha_programada,
      direccion: s.direccion,
      materiales: mats(s),
      peso: s.peso_kg,
      estado: s.estado,
      notas: s.notas || "",
      puntos_otorgados: s.puntos_otorgados
    }));
    res.json({ data, count });
  } catch (e) {
    console.error("ADMIN GET /api/admin/solicitudes error:", e?.message, e?.parent?.sqlMessage);
    res.status(500).json({ error: "No se pudo cargar" });
  }
});

// ⚠️ PATCH /api/admin/solicitudes/:id
r.patch("/:id", async (req, res) => {
 // diagnóstico
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "id inválido" });

  const { estado, peso_kg } = req.body || {};
  try {
    const s = await Solicitud.findByPk(id);
    if (!s) return res.status(404).json({ error: "Solicitud no encontrada" });

    const prevPuntos = s.puntos_otorgados || 0;
    const nextEstado = estado || s.estado;
    const nextPeso = peso_kg === "" || peso_kg === undefined || peso_kg === null
      ? s.peso_kg
      : Number(peso_kg);

    // 10 puntos / kg si está completado
    const newPuntos = nextEstado === "completado" ? Math.round((Number(nextPeso) || 0) * 10) : 0;
    const delta = newPuntos - prevPuntos;

    await s.update({
      estado: nextEstado,
      peso_kg: nextPeso,
      puntos_otorgados: newPuntos
    });

    if (delta !== 0) {
      await Usuario.increment({ puntos: delta }, { where: { id: s.usuario_id } });
    }

    res.json({
      ok: true,
      id: s.id,
      estado: s.estado,
      peso_kg: s.peso_kg,
      puntos_otorgados: s.puntos_otorgados,
      delta_puntos_usuario: delta
    });
  } catch (e) {
    console.error("ADMIN PATCH /api/admin/solicitudes/:id error:", e?.message, e?.parent?.sqlMessage);
    res.status(500).json({ error: "No se pudo guardar" });
  }
});

// Catch de diagnóstico para 404 dentro del router
r.all("*", (req, res) => {
  res.status(404).json({ error: "Ruta admin no encontrada", path: req.originalUrl, method: req.method });
});

export default r;
