const { Router } = require('express');
const { asyncHandler } = require('../middleware/errorHandler');
const { requireAuth } = require('../middleware/auth');
const {
  onboardingRules,
  changePasswordRules,
  profileUpdateRules,
  handleValidation,
} = require('../utils/validators');
const userController = require('../controllers/user.controller');

const router = Router();

router.use(requireAuth);

router.get('/profile', asyncHandler(userController.getProfile));
router.put('/profile', profileUpdateRules, handleValidation, asyncHandler(userController.updateProfile));

router.post(
  '/onboarding',
  onboardingRules,
  handleValidation,
  asyncHandler(userController.saveOnboarding)
);

router.put(
  '/password',
  changePasswordRules,
  handleValidation,
  asyncHandler(userController.changePassword)
);

router.post('/streak-checkin', asyncHandler(userController.streakCheckIn));

module.exports = router;
