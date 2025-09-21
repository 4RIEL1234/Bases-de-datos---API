const express = require('express');
const router = express.Router();
const reservaController = require('../controllers/reservaController');

router.get('/', reservaController.obtenerTodos);
router.get('/:id', reservaController.obtenerPorId);
router.post('/', reservaController.crear);
router.patch('/:id', reservaController.actualizar);
router.delete('/:id', reservaController.eliminar);

module.exports = router;
