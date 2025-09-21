const express = require('express');
const router = express.Router();

const estadoVehiculoController = require('../controllers/estadoVehiculoController');

router.get('/', estadoVehiculoController.obtenerTodos);
router.get('/:id', estadoVehiculoController.obtenerPorId);
router.post('/', estadoVehiculoController.crear);
router.patch('/:id', estadoVehiculoController.actualizar);
router.delete('/:id', estadoVehiculoController.eliminar);

module.exports = router;
