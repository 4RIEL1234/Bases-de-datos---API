const { Cliente } = require('../models');

// Obtener todos los clientes
async function obtenerTodos(req, res) {
  try {
    const clientes = await Cliente.findAll();
    res.json(clientes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener clientes' });
  }
}

// Obtener cliente por ID
async function obtenerPorId(req, res) {
  try {
    const { id } = req.params;
    const cliente = await Cliente.findByPk(id);

    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    res.json(cliente);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener cliente' });
  }
}

// Crear un nuevo cliente
async function crear(req, res) {
  try {
    const nuevoCliente = await Cliente.create(req.body);
    res.status(201).json(nuevoCliente);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al crear cliente', details: error.message });
  }
}

// Actualizar parcialmente un cliente (PATCH)
async function actualizar(req, res) {
  try {
    const { id } = req.params;
    const cliente = await Cliente.findByPk(id);

    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    await cliente.update(req.body);
    res.json(cliente);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al actualizar cliente', details: error.message });
  }
}

// Eliminar un cliente
async function eliminar(req, res) {
  try {
    const { id } = req.params;
    const cliente = await Cliente.findByPk(id);

    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    await cliente.destroy();
    res.json({ message: 'Cliente eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar cliente' });
  }
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
