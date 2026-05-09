const User = require('../models/User');
const Progress = require('../models/Progress');

function mapTribeId(t) {
  const x = String(t).toLowerCase().trim();
  if (x === 'others') return 'igbo';
  if (x === 'haus') return 'hausa';
  if (['igbo', 'yoruba', 'hausa'].includes(x)) return x;
  return 'igbo';
}

function buildRecommendations(user, progress) {
  const recs = [];
  const tribesRaw = user.onboarding?.tribes?.length
    ? user.onboarding.tribes
    : ['igbo', 'yoruba', 'hausa'];
  const tribes = [...new Set(tribesRaw.map(mapTribeId))];

  const level = user.onboarding?.languageLevel || 'beginner';
  const interests = user.onboarding?.interests || [];
  const interestSet = new Set(interests.map((i) => String(i).toLowerCase()));

  const primary = tribes[0];
  recs.push({
    type: 'lesson',
    title: `${primary.toUpperCase()} — ${level} starter pack`,
    href: `/dashboard/learn/${primary}?level=${level}`,
    reason: 'Matched to your heritage focus',
  });

  if (interestSet.has('language')) {
    recs.push({
      type: 'lesson',
      title: 'Pronunciation practice',
      href: `/dashboard/learn/${primary}?level=${level}`,
      reason: 'You chose language learning',
    });
  }

  if (interestSet.has('food')) {
    recs.push({
      type: 'culture',
      title: 'Explore cuisine & hospitality',
      href: `/dashboard/culture/${primary}?tab=food`,
      reason: 'You chose food traditions',
    });
  }

  if (interestSet.has('culture')) {
    recs.push({
      type: 'culture',
      title: 'Customs & festivals',
      href: `/dashboard/culture/${primary}?tab=traditions`,
      reason: 'You chose culture & traditions',
    });
  }

  if (progress?.consecutiveSkips >= 2 || (progress?.quizScores?.slice(-1)?.[0]?.score ?? 100) < 50) {
    recs.unshift({
      type: 'lesson',
      title: 'Easier recap: beginner greetings',
      href: `/dashboard/learn/${primary}?level=beginner`,
      reason: 'Let’s reinforce basics for confidence',
    });
  }

  if (level === 'beginner') {
    recs.push({
      type: 'lesson',
      title: 'Igbo greetings pack',
      href: `/dashboard/learn/igbo?level=beginner`,
      reason: 'Beginner essentials',
    });
  }

  /** Simple “collaborative-lite”: suggest a second tribe if user picked one */
  const alt = tribes.find((t) => t !== primary) || (primary === 'igbo' ? 'yoruba' : 'igbo');
  recs.push({
    type: 'culture',
    title: `${alt.toUpperCase()} proverbs carousel`,
    href: `/dashboard/culture/${alt}?tab=proverbs`,
    reason: 'Cross-tribe curiosity boost',
  });

  return recs.slice(0, 8);
}

async function recommendations(req, res) {
  const user = await User.findById(req.userId);
  const progress = await Progress.findOne({ userId: req.userId }).lean();

  const items = user ? buildRecommendations(user, progress) : [];
  return res.json({ success: true, recommendations: items });
}

module.exports = { recommendations };
