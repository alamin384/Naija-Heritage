const Lesson = require('../models/Lesson');

async function listLessons(req, res) {
  const { tribe, level } = req.params;
  if (!['igbo', 'hausa', 'yoruba'].includes(tribe)) {
    return res.status(400).json({ success: false, message: 'Unknown tribe' });
  }
  if (!['beginner', 'intermediate', 'advanced'].includes(level)) {
    return res.status(400).json({ success: false, message: 'Unknown level' });
  }

  const lessons = await Lesson.find({ tribe, level }).sort({ orderIndex: 1 }).lean();
  return res.json({ success: true, lessons });
}

module.exports = { listLessons };
