const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');

const COOKIE = 'refresh_token';

function cookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
}

async function register(req, res) {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(409).json({ success: false, message: 'Email already registered' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });

  const accessToken = signAccessToken({ sub: user.id });
  const refreshToken = signRefreshToken({ sub: user.id, rv: user.refreshVersion });

  res.cookie(COOKIE, refreshToken, cookieOptions());

  return res.status(201).json({
    success: true,
    accessToken,
    user: user.safeJson(),
  });
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const accessToken = signAccessToken({ sub: user.id });
  const refreshToken = signRefreshToken({ sub: user.id, rv: user.refreshVersion });

  res.cookie(COOKIE, refreshToken, cookieOptions());

  return res.json({
    success: true,
    accessToken,
    user: user.safeJson(),
  });
}

async function refresh(req, res) {
  const token = req.cookies?.[COOKIE];
  if (!token) {
    return res.status(401).json({ success: false, message: 'No refresh token' });
  }

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid refresh token' });
  }

  const user = await User.findById(payload.sub);
  if (!user || user.refreshVersion !== payload.rv) {
    return res.status(401).json({ success: false, message: 'Refresh token revoked' });
  }

  const accessToken = signAccessToken({ sub: user.id });
  return res.json({ success: true, accessToken, user: user.safeJson() });
}

async function logout(req, res) {
  if (req.userId) {
    await User.findByIdAndUpdate(req.userId, { $inc: { refreshVersion: 1 } });
  }
  res.clearCookie(COOKIE, { path: '/' });
  return res.json({ success: true });
}

module.exports = { register, login, refresh, logout, COOKIE };
