// HU15: solo deja pasar si el administrador ha iniciado sesión
function requireAdmin(req, res, next) {
  if (!req.session.admin) {
    return res.redirect('/login');
  }
  next();
}

module.exports = requireAdmin;