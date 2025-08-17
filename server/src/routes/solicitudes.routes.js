import { Router } from "express";
import { protect } from "../auth.js";
import Solicitud from "../models/Solicitud.js";

const r = Router();
r.use(protect);

// helper para validar al menos 1 material
function algunoMaterial(mats = {}) {
  return !!(mats.papel || mats.plastico || mats.vidrio || mats.metal || mats.electronicos);
}

function booleansFrom(mats = {}) {
  return {
    mat_papel:        !!mats.papel,
    mat_plastico:     !!mats.plastico,
    mat_vidrio:       !!mats.vidrio,
    mat_metal:        !!mats.metal,
    mat_electronicos: !!mats.electronicos,
  };
}

function nombresDesdeBooleans(s) {
  const arr = [];
  if (s.mat_papel)        arr.push("Papel/Cartón");
  if (s.mat_plastico)     arr.push("Plástico");
  if (s.mat_vidrio)       arr.push("Vidrio");
  if (s.mat_metal)        arr.push("Metal");
  if (s.mat_electronicos) arr.push("Electrónicos");
  return arr;
}

// Crear solicitud
r.post("/", async (req, res) => {
  const { fecha, franja, direccion, ciudad, postal, notas, materiales } = req.body;

  if (!fecha || !direccion || !ciudad) {
    return res.status(400).json({ error: "Datos incompletos" });
  }
  if (!algunoMaterial(materiales)) {
    return res.status(400).json({ error: "Selecciona al menos un material" });
  }

  const s = await Solicitud.create({
    usuario_id: req.user.uid,
    fecha_programada: fecha,
    franja_horaria: franja || "Manana",
    direccion,
    ciudad,
    codigo_postal: postal || null,
    notas: notas || null,
    ...booleansFrom(materiales),
  });

  return res.status(201).json({ id: s.id });
});

// Listar historial del usuario
r.get("/", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit || "10"), 50);
  const offset = parseInt(req.query.offset || "0");

  const { rows, count } = await Solicitud.findAndCountAll({
    where: { usuario_id: req.user.uid },
    order: [["fecha_programada", "DESC"]],
    limit,
    offset,
  });

  const data = rows.map((s) => ({
    id: s.id,
    fecha: s.fecha_programada,
    direccion: s.direccion,
    materiales: nombresDesdeBooleans(s), // <- lo que espera tu front
    peso: s.peso_kg,
    estado: s.estado,
    notas: s.notas || "",
  }));

  res.json({ data, count });
});

export default r;
