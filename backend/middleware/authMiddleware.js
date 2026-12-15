const jwt = require('jsonwebtoken');
const SECRET_KEY = 'cle_jwt_secrete_bouquets_tp3';

exports.checkAuthOptional = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    req.user = null;
    return next();
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    req.user = err ? null : decoded;
    next();
  });
};

exports.requireAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Authentification requise' });

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(403).json({ error: 'Token invalide' });
    req.user = decoded;
    next();
  });
};

exports.SECRET_KEY = SECRET_KEY;
