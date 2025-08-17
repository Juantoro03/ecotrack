import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db.js";

export default class Usuario extends Model {}

Usuario.init(
  {
    nombre:        { type: DataTypes.STRING(80),  allowNull: false },
    apellido:      { type: DataTypes.STRING(80),  allowNull: false },
    email:         { type: DataTypes.STRING(160), allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING(255), allowNull: false },
    rol:           { type: DataTypes.ENUM("user","admin","collector"), defaultValue: "user" },
    telefono:      { type: DataTypes.STRING(30) },
    ciudad:        { type: DataTypes.STRING(80) },
    direccion:     { type: DataTypes.STRING(160) },
    puntos:        { type: DataTypes.INTEGER, defaultValue: 0 },
    estado:        { type: DataTypes.ENUM("activo","inactivo"), defaultValue: "activo" }
  },
  {
    sequelize,
    modelName: "usuario",
    tableName: "usuarios",
    timestamps: true,
    underscored: true
  }
);
