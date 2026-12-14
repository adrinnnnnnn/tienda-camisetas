var express = require('express');
var path = require('path');
var logger = require('morgan');
var session = require('express-session');

var indexRouter = require('./routes/index');
var camisetasRouter = require('./routes/camisetas');
var authRouter = require('./routes/auth');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Sesión: guarda si el administrador ha iniciado sesión
app.use(session({
  secret: process.env.SESSION_SECRET || 'secreto-desarrollo',
  resave: false,
  saveUninitialized: false
}));

app.use('/', indexRouter);
app.use('/', camisetasRouter);
app.use('/', authRouter);

// 404: ninguna ruta ha respondido (va después de todas las rutas)
app.use(function(req, res) {
  res.status(404).render('error', {
    titulo: 'Página no encontrada',
    mensaje: 'La página que buscas no existe.',
    pagina: '',
    admin: req.session.admin
  });
});

// Errores: 4 parámetros, siempre al final
app.use(function(err, req, res, next) {
  console.error(err);
  res.status(500).render('error', {
    titulo: 'Error interno',
    mensaje: 'Algo ha fallado. Inténtalo de nuevo más tarde.',
    pagina: '',
    admin: req.session.admin
  });
});

module.exports = app;