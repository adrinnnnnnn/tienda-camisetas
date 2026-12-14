var express = require('express');
var router = express.Router();
var db = require('../data/jsonStoreSyncCamisetas');
var requireAdmin = require('../middlewares/requireAdmin');

/* GET listado de un estilo, con filtro opcional por color (HU2, HU3) */
router.get('/estilo/:estilo', function(req, res, next) {
  var estilo = req.params.estilo;

  // HU9: si el estilo no existe, mensaje de error claro
  if (!db.getDistinct('estilo').has(estilo)) {
    return res.status(404).render('error', {
      titulo: 'Estilo no encontrado',
      mensaje: 'El estilo "' + estilo + '" no existe. Prueba con casual, deportiva, vintage o urbana.',
      pagina: '',
      admin: req.session.admin
    });
  }

  var camisetasDelEstilo = db.getByEstilo(estilo);

  // Colores que existen en ESTE estilo (sin repetir)
  var colores = new Set(camisetasDelEstilo.map(function(camiseta) {
    return camiseta.color;
  }));

  // Si viene ?color=..., filtramos; si no, mostramos todas
  var colorElegido = req.query.color || '';
  var camisetas = camisetasDelEstilo;
  if (colorElegido !== '') {
    camisetas = camisetasDelEstilo.filter(function(camiseta) {
      return camiseta.color === colorElegido;
    });
  }

  res.render('estilo', {
    titulo: 'Estilo ' + estilo,
    pagina: estilo,
    admin: req.session.admin,
    estilo: estilo,
    colores: colores,
    colorElegido: colorElegido,
    camisetas: camisetas
  });
});

/* GET ficha de una camiseta (HU4, HU5, HU6, HU7) */
router.get('/camiseta/:id', function(req, res, next) {
  var camiseta = db.getById(req.params.id);

  // HU9: si la camiseta no existe, mensaje de error claro
  if (camiseta === null) {
    return res.status(404).render('error', {
      titulo: 'Camiseta no encontrada',
      mensaje: 'La camiseta que buscas no existe o ya no está en el catálogo.',
      pagina: '',
      admin: req.session.admin
    });
  }

  res.render('camiseta', {
    titulo: camiseta.nombre,
    pagina: camiseta.estilo,
    admin: req.session.admin,
    camiseta: camiseta
  });
});

/* POST eliminar una camiseta: solo administrador (HU13, HU14, HU15) */
router.post('/camiseta/:id/eliminar', requireAdmin, function(req, res, next) {
  var eliminada = db.remove(req.params.id);

  if (!eliminada) {
    return res.status(404).render('error', {
      titulo: 'Camiseta no encontrada',
      mensaje: 'No se ha podido eliminar: la camiseta no existe.',
      pagina: '',
      admin: req.session.admin
    });
  }

  // HU14: tras eliminar, vuelve a la página de inicio
  res.redirect('/');
});

module.exports = router;