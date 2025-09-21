// src/models/Pago.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pago = sequelize.define('Pago', {
  ID_pago: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  fecha_pago: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  metodo_pago: {
    type: DataTypes.ENUM('EFECTIVO', 'TARJETA'),
    allowNull: false
  },
  ID_reserva: {
    type: DataTypes.INTEGER,
    allowNull: true // En tu SQL no especificaste NOT NULL
  }
}, {
  tableName: 'pagos',
  timestamps: false,
  charset: 'utf8mb4',
  collate: 'utf8mb4_0900_ai_ci'
});

module.exports = Pago;
