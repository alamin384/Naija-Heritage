const mongoose = require('mongoose');

const completedSchema = new mongoose.Schema(
  {
    lessonKey: { type: String, required: true },
    tribe: { type: String, required: true },
    level: { type: String, required: true },
    accuracy: { type: Number, default: 0 },
    completedAt: { type: Date, default: () => new Date() },
  },
  { _id: false }
);

const quizSchema = new mongoose.Schema(
  {
    tribe: { type: String, required: true },
    level: { type: String, required: true },
    score: { type: Number, required: true },
    total: { type: Number, default: 5 },
    date: { type: Date, default: () => new Date() },
  },
  { _id: false }
);

const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    lessonsCompleted: { type: [completedSchema], default: [] },
    quizScores: { type: [quizSchema], default: [] },
    wordsLearned: { type: Number, default: 0 },
    lessonsCompletedCount: { type: Number, default: 0 },
    timeSpentMinutes: { type: Number, default: 0 },
    lastLesson: {
      tribe: { type: String, default: null },
      level: { type: String, default: null },
      lessonKey: { type: String, default: null },
      title: { type: String, default: null },
      updatedAt: { type: Date, default: null },
    },
    consecutiveSkips: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Progress || mongoose.model('Progress', progressSchema);
