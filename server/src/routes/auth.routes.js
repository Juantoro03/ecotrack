import { Router } from "express";
import bcrypt from "bcryptjs";
import Usuario from "../models/Usuario.js";
import { sign } from "../auth.js";

const r = Router();

r.post("/register", async (req, res) => {
  try {
    const { nombreCompleto, email, password, telefono, direccion, ciudad } = req.body;

    if (!nombreCompleto || !email || !password) {
      return res.status(400).json({ error: "Campos requeridos" });
    }

    const partes = nombreCompleto.trim().split(/\s+/);
    const nombre = partes.shift() || "";
    const apellido = partes.join(" ") || "";

    const exists = await Usuario.findOne({ where: { email } });
    if (exists) return res.status(409).json({ error: "Email ya registrado" });

    const password_hash = await bcrypt.hash(password, 10);

    // Ajusta campos según tu modelo: si no tienes telefono/direccion/ciudad, quítalos.
    const u = await Usuario.create({
      nombre,
      apellido,
      email,
      password_hash,
      telefono,
      direccion,
      ciudad,
    });

    res.status(201).json({ id: u.id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error al registrar" });
  }
});

r.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const u = await Usuario.findOne({ where: { email } });
  if (!u) return res.status(401).json({ error: "Credenciales inválidas" });
  const ok = await bcrypt.compare(password, u.password_hash);
  if (!ok) return res.status(401).json({ error: "Credenciales inválidas" });
  res.json({ token: sign(u) });
});

export default r;
