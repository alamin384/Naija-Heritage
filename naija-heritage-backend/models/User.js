const mongoose = require('mongoose');

const onboardingSchema = new mongoose.Schema(
  {
    tribes: [{ type: String, trim: true }],
    interests: [{ type: String, trim: true }],
    languageLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    goals: [{ type: String, trim: true }],
    audioEnabled: { type: Boolean, default: true },
  },
  { _id: false }
);

const streakSchema = new mongoose.Schema(
  {
    current: { type: Number, default: 0 },
    longest: { type: Number, default: 0 },
    lastActiveDate: { type: Date, default: null },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    onboarding: { type: onboardingSchema, default: () => ({}) },
    onboardingComplete: { type: Boolean, default: false },
    streaks: { type: streakSchema, default: () => ({}) },
    /** YYYY-MM-DD -> minutes learned (lightweight activity map) */
    activityByDate: {
      type: Map,
      of: Number,
      default: () => new Map(),
    },
    refreshVersion: { type: Number, default: 0 },
  },
  { timestamps: true }
);

userSchema.methods.safeJson = function safeJson() {
  return {
    id: this.id,
    name: this.name,
    email: this.email,
    onboarding: this.onboarding,
    onboardingComplete: this.onboardingComplete,
    streaks: this.streaks,
    activityByDate: this.activityByDate ? Object.fromEntries(this.activityByDate) : {},
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
