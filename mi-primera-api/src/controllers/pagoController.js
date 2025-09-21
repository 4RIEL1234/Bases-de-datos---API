const { Pago, Reserva } = require('../models');

// Obtener todos los pagos (incluyendo reserva)
async function obtenerTodos(req, res) {
  try {
    const pagos = await Pago.findAll({
      include: { model: Reserva, as: 'reserva' }
    });
    res.json(pagos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener pagos' });
  }
}

// Obtener pago por ID
async function obtenerPorId(req, res) {
  try {
    const { id } = req.params;
    const pago = await Pago.findByPk(id, {
      include: { model: Reserva, as: 'reserva' }
    });

    if (!pago) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }

    res.json(pago);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener pago' });
  }
}

// Crear nuevo pago
async function crear(req, res) {
  try {
    const nuevoPago = await Pago.create(req.body);
    res.status(201).json(nuevoPago);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al crear pago', details: error.message });
  }
}

// Actualizar parcialmente un pago
async function actualizar(req, res) {
  try {
    const { id } = req.params;
    const pago = await Pago.findByPk(id);

    if (!pago) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }

    await pago.update(req.body);
    res.json(pago);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al actualizar pago', details: error.message });
  }
}

// Eliminar un pago
async function eliminar(req, res) {
  try {
    const { id } = req.params;
    const pago = await Pago.findByPk(id);

    if (!pago) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }

    await pago.destroy();
    res.json({ message: 'Pago eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar pago' });
  }
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
