const express = require('express');
const router = express.Router();
const {listarTareas, crearTarea, actualizarTarea, eliminarTarea} = require('../controllers/taskController');


router.get('/task', listarTareas);
router.post('/task', crearTarea);
router.put('/task/:id', actualizarTarea);
router.delete('/task/:id', eliminarTarea);

module.exports = router;
