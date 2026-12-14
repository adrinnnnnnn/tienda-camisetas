var express = require('express');
var router = express.Router();
var db = require('../data/jsonStoreSyncCamisetas');

/* GET página de inicio: camisetas en oferta (HU1) */
router.get('/', function(req, res, next) {
  var camisetas = db.getAll().filter(function(camiseta) {
    return camiseta.oferta === true;
  });

  res.render('index', {
    titulo: 'Inicio',
    pagina: 'inicio',
    admin: req.session.admin,
    camisetas: camisetas
  });
});

/* GET página sobre nosotros (HU8) */
router.get('/sobre-nosotros', function(req, res, next) {
  res.render('nosotros', {
    titulo: 'Sobre nosotros',
    pagina: 'sobre-nosotros',
    admin: req.session.admin
  });
});

module.exports = router;
module.exports = router;