const mongoose = require('mongoose');

const lessonItemSchema = new mongoose.Schema(
  {
    word: { type: String, trim: true },
    sentence: { type: String, trim: true },
    proverb: { type: String, trim: true },
    pronunciation: { type: String, trim: true },
    meaning: { type: String, trim: true },
    example: { type: String, trim: true },
  },
  { _id: false }
);

const lessonSchema = new mongoose.Schema(
  {
    tribe: {
      type: String,
      enum: ['igbo', 'hausa', 'yoruba'],
      required: true,
      index: true,
    },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
      index: true,
    },
    orderIndex: { type: Number, default: 0 },
    title: { type: String, default: 'Lesson' },
    items: { type: [lessonItemSchema], default: [] },
    source: {
      type: String,
      enum: ['static', 'ai'],
      default: 'static',
    },
    /** cache key for deterministic AI regen */
    cacheKey: { type: String, default: null },
  },
  { timestamps: true }
);

lessonSchema.index({ tribe: 1, level: 1, orderIndex: 1 });

module.exports = mongoose.models.Lesson || mongoose.model('Lesson', lessonSchema);
