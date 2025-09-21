const { Vehiculo, EstadoVehiculo } = require('../models');

async function obtenerTodos(req, res) {
  try {
    const vehiculos = await Vehiculo.findAll({
      include: { model: EstadoVehiculo, as: 'estado' }
    });
    res.json(vehiculos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener vehículos' });
  }
}

async function obtenerPorId(req, res) {
  try {
    const { id } = req.params;
    const vehiculo = await Vehiculo.findByPk(id, {
      include: { model: EstadoVehiculo, as: 'estado' }
    });

    if (!vehiculo) {
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    }

    res.json(vehiculo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener vehículo' });
  }
}

async function crear(req, res) {
  try {
    const nuevoVehiculo = await Vehiculo.create(req.body);
    res.status(201).json(nuevoVehiculo);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al crear vehículo', details: error.message });
  }
}

async function actualizar(req, res) {
  try {
    const { id } = req.params;
    const vehiculo = await Vehiculo.findByPk(id);

    if (!vehiculo) {
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    }

    await vehiculo.update(req.body);
    res.json(vehiculo);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al actualizar vehículo', details: error.message });
  }
}

async function eliminar(req, res) {
  try {
    const { id } = req.params;
    const vehiculo = await Vehiculo.findByPk(id);

    if (!vehiculo) {
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    }

    await vehiculo.destroy();
    res.json({ message: 'Vehículo eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar vehículo' });
  }
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
