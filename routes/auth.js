var express = require('express');
var router = express.Router();

// Credenciales del administrador: en Render se configuran como variables de entorno
var ADMIN_USER = process.env.ADMIN_USER || 'admin';
var ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';

/* GET formulario de login (HU10) */
router.get('/login', function(req, res, next) {
  res.render('login', {
    titulo: 'Acceso administrador',
    pagina: 'login',
    admin: req.session.admin,
    error: null
  });
});

/* POST comprobar credenciales (HU10, HU11) */
router.post('/login', function(req, res, next) {
  var usuario = req.body.usuario;
  var password = req.body.password;

  // HU11: si se equivoca, se vuelve a mostrar el formulario con un aviso
  if (usuario !== ADMIN_USER || password !== ADMIN_PASS) {
    return res.status(401).render('login', {
      titulo: 'Acceso administrador',
      pagina: 'login',
      admin: req.session.admin,
      error: 'Credenciales incorrectas'
    });
  }

  // Correcto: se guarda en la sesión y se redirige (patrón POST/Redirect/GET)
  req.session.admin = true;
  res.redirect('/');
});

/* POST cerrar sesión (HU12) */
router.post('/logout', function(req, res, next) {
  req.session.destroy(function() {
    res.redirect('/');
  });
});

module.exports = router;