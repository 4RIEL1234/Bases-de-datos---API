// src/models/index.js

const Cliente = require('./Cliente');
const Vehiculo = require('./Vehiculo');
const EstadoVehiculo = require('./EstadoVehiculo');
const Reserva = require('./Reserva');
const Pago = require('./Pago');

// Definir las relaciones entre modelos

// Un EstadoVehiculo puede tener muchos Vehiculos
EstadoVehiculo.hasMany(Vehiculo, {
  foreignKey: 'ID_estado',
  as: 'vehiculos' // Alias para la relación
});

// Un Vehiculo pertenece a un EstadoVehiculo
Vehiculo.belongsTo(EstadoVehiculo, {
  foreignKey: 'ID_estado',
  as: 'estado' // Alias para acceder desde Vehiculo
});

// Un Cliente puede tener muchas Reservas
Cliente.hasMany(Reserva, {
  foreignKey: 'ID_cliente',
  as: 'reservas'
});

// Una Reserva pertenece a un Cliente
Reserva.belongsTo(Cliente, {
  foreignKey: 'ID_cliente',
  as: 'cliente'
});

// Un Vehiculo puede tener muchas Reservas
Vehiculo.hasMany(Reserva, {
  foreignKey: 'ID_matricula',
  as: 'reservas'
});

// Una Reserva pertenece a un Vehiculo
Reserva.belongsTo(Vehiculo, {
  foreignKey: 'ID_matricula',
  as: 'vehiculo'
});

// Una Reserva puede tener muchos Pagos
Reserva.hasMany(Pago, {
  foreignKey: 'ID_reserva',
  as: 'pagos'
});

// Un Pago pertenece a una Reserva
Pago.belongsTo(Reserva, {
  foreignKey: 'ID_reserva',
  as: 'reserva'
});

// Exportar todos los modelos con asociaciones definidas
module.exports = {
  Cliente,
  Vehiculo,
  EstadoVehiculo,
  Reserva,
  Pago
};
