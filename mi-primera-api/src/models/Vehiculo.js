// src/models/Vehiculo.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Definir el modelo Vehiculo
const Vehiculo = sequelize.define('Vehiculo', {
  ID_matricula: {
    type: DataTypes.STRING(6),
    primaryKey: true,
    allowNull: false
  },
  marca: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  modelo: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  color: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  año: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  ID_estado: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'vehiculos',
  timestamps: false,
  charset: 'utf8mb4',
  collate: 'utf8mb4_0900_ai_ci'
});

module.exports = Vehiculo;
