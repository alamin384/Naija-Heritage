const bcrypt = require('bcryptjs');
const User = require('../models/User');

function startOfUtcDay(d = new Date()) {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

function addDaysUtc(d, days) {
  const x = new Date(d);
  x.setUTCDate(x.getUTCDate() + days);
  return x;
}

function getDateKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

async function getProfile(req, res) {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  return res.json({ success: true, user: user.safeJson() });
}

async function updateProfile(req, res) {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  const allowed = ['name', 'audioEnabled', 'languageLevel', 'tribes', 'interests', 'goals'];
  for (const key of allowed) {
    if (req.body[key] === undefined) continue;
    if (['tribes', 'interests', 'goals'].includes(key)) {
      user.onboarding[key] = req.body[key];
    } else if (key === 'name') {
      user.name = req.body.name;
    } else if (key === 'audioEnabled') {
      user.onboarding.audioEnabled = req.body.audioEnabled;
    } else if (key === 'languageLevel') {
      user.onboarding.languageLevel = req.body.languageLevel;
    }
  }

  await user.save();
  return res.json({ success: true, user: user.safeJson() });
}

async function saveOnboarding(req, res) {
  const { tribes, interests, languageLevel, goals, audioEnabled } = req.body;
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  user.onboarding = {
    tribes,
    interests,
    languageLevel,
    goals,
    audioEnabled,
  };
  user.onboardingComplete = true;
  await user.save();

  return res.json({ success: true, user: user.safeJson() });
}

async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.userId).select('+passwordHash');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  const ok = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!ok) return res.status(400).json({ success: false, message: 'Current password is incorrect' });

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  user.refreshVersion += 1;
  await user.save();

  return res.json({ success: true, message: 'Password updated' });
}

async function streakCheckIn(req, res) {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  const today = startOfUtcDay();
  const last = user.streaks.lastActiveDate ? startOfUtcDay(user.streaks.lastActiveDate) : null;

  let current = user.streaks.current || 0;
  if (!last) {
    current = 1;
  } else {
    const diffDays = Math.round((today - last) / (24 * 60 * 60 * 1000));
    if (diffDays === 0) {
      // same day: no change
    } else if (diffDays === 1) {
      current += 1;
    } else {
      current = 1;
    }
  }

  user.streaks.lastActiveDate = new Date();
  user.streaks.current = current;
  user.streaks.longest = Math.max(user.streaks.longest || 0, current);

  const key = getDateKey();
  const prev = user.activityByDate.get(key) || 0;
  user.activityByDate.set(key, prev + 1);

  await user.save();

  return res.json({ success: true, streaks: user.streaks, activityKey: key });
}

module.exports = {
  getProfile,
  updateProfile,
  saveOnboarding,
  changePassword,
  streakCheckIn,
  getDateKey,
  addDaysUtc,
  startOfUtcDay,
};
