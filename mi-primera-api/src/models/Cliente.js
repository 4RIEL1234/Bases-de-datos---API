// src/models/Cliente.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Definir el modelo Cliente
const Cliente = sequelize.define('Cliente', {
  ID_cliente: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  nombre: {
    type: DataTypes.STRING(50),
    allowNull: true // No especificaste NOT NULL en SQL
  },
  apellido: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  rut: {
    type: DataTypes.STRING(12),
    allowNull: false,
    unique: true
  },
  telefono: {
    type: DataTypes.STRING(30),
    allowNull: true
  }
}, {
  tableName: 'clientes',
  timestamps: false,
  charset: 'utf8mb4',
  collate: 'utf8mb4_0900_ai_ci'
});

module.exports = Cliente;
