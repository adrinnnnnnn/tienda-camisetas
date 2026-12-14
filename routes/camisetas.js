var express = require('express');
var router = express.Router();
var db = require('../data/jsonStoreSyncCamisetas');

/* GET listado de un estilo, con filtro opcional por color (HU2, HU3) */
router.get('/estilo/:estilo', function(req, res, next) {
  var estilo = req.params.estilo;

  // Si el estilo no existe, pasamos al 404
  if (!db.getDistinct('estilo').has(estilo)) {
    return next();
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

  // Si la camiseta no existe, pasamos al 404
  if (camiseta === null) {
    return next();
  }

  res.render('camiseta', {
    titulo: camiseta.nombre,
    pagina: camiseta.estilo,
    admin: req.session.admin,
    camiseta: camiseta
  });
});

module.exports = router;