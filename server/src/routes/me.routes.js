import { Router } from "express";
import { protect } from "../auth.js";
import Usuario from "../models/Usuario.js";

const r = Router();
r.use(protect);

r.get("/", async (req, res) => {
  const u = await Usuario.findByPk(req.user.uid, {
    attributes: ["nombre","apellido","email","telefono","ciudad","direccion","puntos","rol"]
  });
  res.json(u);
});

export default r;
