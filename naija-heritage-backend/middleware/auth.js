const jwt = require('../utils/jwt');
const User = require('../models/User');

function attachUserFromToken(req, res, next) {
  const h = req.headers.authorization;
  const token = h && h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return next();
  try {
    const payload = jwt.verifyAccessToken(token);
    req.userId = payload.sub;
  } catch {
    // ignore invalid access token (client can refresh)
  }
  next();
}

function requireAuth(req, res, next) {
  const h = req.headers.authorization;
  const token = h && h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  try {
    const payload = jwt.verifyAccessToken(token);
    req.userId = payload.sub;
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
}

module.exports = { attachUserFromToken, requireAuth };
