import express from "express";
import dotenv from "dotenv";
import { sequelize } from "./db.js";

import Usuario from "./models/Usuario.js";
import Solicitud from "./models/Solicitud.js";

// Asociaciones con alias (¡antes del sync!)
Usuario.hasMany(Solicitud, { foreignKey: "usuario_id", as: "solicitudes" });
Solicitud.belongsTo(Usuario, { foreignKey: "usuario_id", as: "usuario" });

import authRoutes from "./routes/auth.routes.js";
import meRoutes from "./routes/me.routes.js";
import solicitudesRoutes from "./routes/solicitudes.routes.js";
import adminSolicitudesRoutes from "./routes/admin.solicitudes.routes.js";

dotenv.config();
const app = express();
app.use(express.json());

// rutas
app.use("/api/auth", authRoutes);
app.use("/api/me", meRoutes);
app.use("/api/solicitudes", solicitudesRoutes);
app.use("/api/admin/solicitudes", adminSolicitudesRoutes); // <- aquí

const PORT = process.env.PORT || 3001;

(async () => {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true }); // en dev
  app.listen(PORT, () => console.log(`API lista en http://localhost:${PORT}`));
})();
