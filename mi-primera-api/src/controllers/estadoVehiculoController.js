const { EstadoVehiculo } = require('../models');

// Obtener todos los estados de vehículo
async function obtenerTodos(req, res) {
  try {
    const estados = await EstadoVehiculo.findAll();
    res.json(estados);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener estados' });
  }
}

// Obtener estado por ID
async function obtenerPorId(req, res) {
  try {
    const { id } = req.params;
    const estado = await EstadoVehiculo.findByPk(id);

    if (!estado) {
      return res.status(404).json({ error: 'Estado no encontrado' });
    }

    res.json(estado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener estado' });
  }
}

// Crear un nuevo estado
async function crear(req, res) {
  try {
    const nuevoEstado = await EstadoVehiculo.create(req.body);
    res.status(201).json(nuevoEstado);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al crear estado', details: error.message });
  }
}

// Actualizar parcialmente un estado (PATCH)
async function actualizar(req, res) {
  try {
    const { id } = req.params;
    const estado = await EstadoVehiculo.findByPk(id);

    if (!estado) {
      return res.status(404).json({ error: 'Estado no encontrado' });
    }

    await estado.update(req.body);
    res.json(estado);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al actualizar estado', details: error.message });
  }
}

// Eliminar un estado
async function eliminar(req, res) {
  try {
    const { id } = req.params;
    const estado = await EstadoVehiculo.findByPk(id);

    if (!estado) {
      return res.status(404).json({ error: 'Estado no encontrado' });
    }

    await estado.destroy();
    res.json({ message: 'Estado eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar estado' });
  }
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
