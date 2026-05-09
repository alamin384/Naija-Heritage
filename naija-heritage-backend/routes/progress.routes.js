const { Router } = require('express');
const { asyncHandler } = require('../middleware/errorHandler');
const { requireAuth } = require('../middleware/auth');
const {
  progressCompleteRules,
  quizSubmitRules,
  handleValidation,
} = require('../utils/validators');
const progress = require('../controllers/progress.controller');

const router = Router();

router.use(requireAuth);

router.get('/', asyncHandler(progress.getProgress));
router.post(
  '/complete',
  progressCompleteRules,
  handleValidation,
  asyncHandler(progress.completeLesson)
);
router.post('/quiz', quizSubmitRules, handleValidation, asyncHandler(progress.submitQuiz));
router.post('/skip', asyncHandler(progress.lessonSkippedSignal));

module.exports = router;
