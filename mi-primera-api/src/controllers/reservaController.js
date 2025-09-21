const { Reserva, Vehiculo, Cliente } = require('../models');

// Obtener todas las reservas (con vehiculo y cliente)
async function obtenerTodos(req, res) {
  try {
    const reservas = await Reserva.findAll({
      include: [
        { model: Vehiculo, as: 'vehiculo' },
        { model: Cliente, as: 'cliente' }
      ]
    });
    res.json(reservas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener reservas' });
  }
}

// Obtener reserva por ID
async function obtenerPorId(req, res) {
  try {
    const { id } = req.params;
    const reserva = await Reserva.findByPk(id, {
      include: [
        { model: Vehiculo, as: 'vehiculo' },
        { model: Cliente, as: 'cliente' }
      ]
    });

    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    res.json(reserva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener reserva' });
  }
}

// Crear nueva reserva
async function crear(req, res) {
  try {
    const nuevaReserva = await Reserva.create(req.body);
    res.status(201).json(nuevaReserva);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al crear reserva', details: error.message });
  }
}

// Actualizar parcialmente una reserva
async function actualizar(req, res) {
  try {
    const { id } = req.params;
    const reserva = await Reserva.findByPk(id);

    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    await reserva.update(req.body);
    res.json(reserva);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al actualizar reserva', details: error.message });
  }
}

// Eliminar una reserva
async function eliminar(req, res) {
  try {
    const { id } = req.params;
    const reserva = await Reserva.findByPk(id);

    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    await reserva.destroy();
    res.json({ message: 'Reserva eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar reserva' });
  }
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
