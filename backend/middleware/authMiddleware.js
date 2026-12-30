const jwt = require('jsonwebtoken');
const SECRET_KEY = 'cle_jwt_secrete_bouquets_tp3';

function extractToken(req) {
  if (req.cookies && req.cookies.jwt) {
    return req.cookies.jwt;
  }
  const authHeader = req.headers['authorization'];
  return authHeader && authHeader.split(' ')[1];
}

exports.checkAuthOptional = (req, res, next) => {
  const token = extractToken(req);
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
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Non authentifié : token manquant' });
  }
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(401).json({ error: 'Non authentifié : token invalide ou expiré' });
    req.user = decoded;
    next();
  });
};

exports.requireRole = (roleExige) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Non authentifié' });
    }
    if (req.user.role !== roleExige) {
      return res.status(403).json({ error: `Accès interdit : rôle '${roleExige}' requis` });
    }
    next();
  };
};

exports.SECRET_KEY = SECRET_KEY;