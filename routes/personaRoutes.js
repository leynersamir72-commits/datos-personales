const router = require('express').Router();
const c = require('../controllers/personaController');

router.get('/', c.listar);
router.get('/personas/nuevo', c.nuevo);
router.post('/personas', c.crear);
router.get('/personas/:id/editar', c.editar);
router.post('/personas/:id', c.actualizar);
router.post('/personas/:id/eliminar', c.eliminar);

module.exports = router;