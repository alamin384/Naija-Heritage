const { body, validationResult } = require('express-validator');

function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  next();
}

const registerRules = [
  body('name').trim().isLength({ min: 2, max: 80 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8, max: 128 }),
];

const loginRules = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
];

const onboardingRules = [
  body('tribes')
    .isArray({ min: 1 })
    .withMessage('Select at least one tribe')
    .custom((arr) =>
      Array.isArray(arr) &&
      arr.every((t) => typeof t === 'string' && t.trim().length > 0)
    ),
  body('interests')
    .isArray({ min: 1 })
    .custom((arr) => Array.isArray(arr) && arr.every((t) => typeof t === 'string')),
  body('languageLevel').isIn(['beginner', 'intermediate', 'advanced']),
  body('goals')
    .isArray({ min: 1 })
    .custom((arr) => Array.isArray(arr) && arr.every((t) => typeof t === 'string')),
  body('audioEnabled').isBoolean(),
];

const changePasswordRules = [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 8, max: 128 }),
];

const profileUpdateRules = [
  body('name').optional().trim().isLength({ min: 2, max: 80 }),
  body('audioEnabled').optional().isBoolean(),
  body('languageLevel').optional().isIn(['beginner', 'intermediate', 'advanced']),
  body('tribes').optional().isArray(),
  body('interests').optional().isArray(),
  body('goals').optional().isArray(),
];

const aiAskRules = [body('message').trim().isLength({ min: 4, max: 2000 })];

const generateWordsRules = [
  body('tribe').isIn(['igbo', 'hausa', 'yoruba']),
  body('level').isIn(['intermediate', 'advanced']),
  body('count').optional().isInt({ min: 3, max: 20 }),
];

const progressCompleteRules = [
  body('tribe').notEmpty(),
  body('level').notEmpty(),
  body('lessonKey').notEmpty(),
  body('accuracy').optional().isFloat({ min: 0, max: 100 }),
  body('timeSpentMinutes').optional().isFloat({ min: 0 }),
  body('wordsAdded').optional().isInt({ min: 0 }),
];

const quizSubmitRules = [
  body('tribe').notEmpty(),
  body('level').notEmpty(),
  body('score').isFloat({ min: 0, max: 100 }),
  body('total').optional().isInt({ min: 1 }),
];

module.exports = {
  handleValidation,
  registerRules,
  loginRules,
  onboardingRules,
  changePasswordRules,
  profileUpdateRules,
  aiAskRules,
  generateWordsRules,
  progressCompleteRules,
  quizSubmitRules,
};
