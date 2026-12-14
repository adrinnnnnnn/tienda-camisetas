var express = require('express');
var router = express.Router();

/* GET página de inicio */
router.get('/', function(req, res, next) {
  res.render('index', { titulo: 'Inicio', pagina: 'inicio', admin: req.session.admin });
});

module.exports = router;