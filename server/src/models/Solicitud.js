import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db.js";

export default class Solicitud extends Model {}

Solicitud.init(
  { usuario_id: {
  type: DataTypes.INTEGER,       // ⬅️ igual que usuarios.id por defecto
  allowNull: false,
  references: { model: "usuarios", key: "id" },
  onDelete: "CASCADE",
},

    fecha_programada: { type: DataTypes.DATEONLY, allowNull: false },
    franja_horaria: {
      type: DataTypes.ENUM("Manana", "Tarde", "Noche"),
      allowNull: false,
      defaultValue: "Manana",
    },
    direccion: { type: DataTypes.STRING(160), allowNull: false },
    ciudad: { type: DataTypes.STRING(80), allowNull: false },
    codigo_postal: { type: DataTypes.STRING(15) },
    notas: { type: DataTypes.TEXT },

    // NUEVOS CAMPOS (materiales como booleans)
    mat_papel:        { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    mat_plastico:     { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    mat_vidrio:       { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    mat_metal:        { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    mat_electronicos: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },

    peso_kg: { type: DataTypes.DECIMAL(6, 2) },
    estado: {
      type: DataTypes.ENUM("pendiente", "programado", "completado", "cancelado"),
      allowNull: false,
      defaultValue: "pendiente",
    },
    puntos_otorgados: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  },
  {
    sequelize,
    modelName: "solicitud",
    tableName: "solicitudes",
    timestamps: true,
    underscored: true,
  }
);
