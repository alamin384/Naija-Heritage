const { Router } = require('express');
const { asyncHandler } = require('../middleware/errorHandler');
const { aiLimiter } = require('../middleware/rateLimiter');
const { requireAuth } = require('../middleware/auth');
const { aiAskRules, generateWordsRules, handleValidation } = require('../utils/validators');
const ai = require('../controllers/ai.controller');

const router = Router();

router.post('/ask', aiLimiter, aiAskRules, handleValidation, asyncHandler(ai.heritageAsk));

router.post(
  '/generate-words',
  requireAuth,
  aiLimiter,
  generateWordsRules,
  handleValidation,
  asyncHandler(ai.generateWords)
);

module.exports = router;
