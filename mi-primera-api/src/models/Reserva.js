// src/models/Reserva.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Reserva = sequelize.define('Reserva', {
  ID_reserva: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  fecha_reserva: {
    type: DataTypes.DATEONLY,
    allowNull: true // No especificaste NOT NULL en SQL
  },
  ID_matricula: {
    type: DataTypes.STRING(6),
    allowNull: false
  },
  ID_cliente: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'reservas',
  timestamps: false,
  charset: 'utf8mb4',
  collate: 'utf8mb4_0900_ai_ci'
});

module.exports = Reserva;
