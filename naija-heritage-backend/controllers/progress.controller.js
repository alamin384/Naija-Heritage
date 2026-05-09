const Progress = require('../models/Progress');

async function getOrCreateProgress(userId) {
  let p = await Progress.findOne({ userId });
  if (!p) {
    p = await Progress.create({ userId });
  }
  return p;
}

async function getProgress(req, res) {
  const p = await getOrCreateProgress(req.userId);
  return res.json({ success: true, progress: p });
}

async function completeLesson(req, res) {
  const { tribe, level, lessonKey, accuracy = 0, timeSpentMinutes = 0, wordsAdded = 0 } =
    req.body;

  const p = await getOrCreateProgress(req.userId);

  const exists = p.lessonsCompleted.some((x) => x.lessonKey === lessonKey && x.level === level);
  if (!exists) {
    p.lessonsCompleted.push({
      tribe,
      level,
      lessonKey,
      accuracy,
      completedAt: new Date(),
    });
    p.lessonsCompletedCount += 1;
    p.wordsLearned += Number(wordsAdded) || 5;
    p.lastLesson = {
      tribe,
      level,
      lessonKey,
      title: 'Continue learning',
      updatedAt: new Date(),
    };
    p.consecutiveSkips = 0;
  }

  if (Number(timeSpentMinutes) > 0) {
    p.timeSpentMinutes += Number(timeSpentMinutes);
  }

  await p.save();

  return res.json({ success: true, progress: p });
}

async function lessonSkippedSignal(req, res) {
  const p = await getOrCreateProgress(req.userId);
  p.consecutiveSkips = (p.consecutiveSkips || 0) + 1;
  await p.save();
  return res.json({ success: true, progress: p });
}

async function submitQuiz(req, res) {
  const { tribe, level, score, total = 5 } = req.body;
  const p = await getOrCreateProgress(req.userId);
  p.quizScores.push({ tribe, level, score, total, date: new Date() });

  const acc = typeof score === 'number' ? score : 0;
  if (acc < 55) {
    p.consecutiveSkips = (p.consecutiveSkips || 0) + 1;
  } else {
    p.consecutiveSkips = 0;
  }

  await p.save();
  return res.json({ success: true, progress: p });
}

module.exports = { getProgress, completeLesson, submitQuiz, lessonSkippedSignal, getOrCreateProgress };
