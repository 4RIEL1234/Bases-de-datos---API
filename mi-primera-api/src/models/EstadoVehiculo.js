// src/models/EstadoVehiculo.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Definir el modelo EstadoVehiculo
const EstadoVehiculo = sequelize.define('EstadoVehiculo', {
  ID_estado: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  estado: {
    type: DataTypes.ENUM('MANTENIMIENTO', 'DISPONIBLE', 'EN USO'),
    allowNull: false,
    defaultValue: 'DISPONIBLE'
  }
}, {
  tableName: 'estado_vehiculos',
  timestamps: false,
  charset: 'utf8mb4',
  collate: 'utf8mb4_0900_ai_ci'
});

module.exports = EstadoVehiculo;
