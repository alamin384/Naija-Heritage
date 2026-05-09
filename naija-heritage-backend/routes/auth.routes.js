const { Router } = require('express');
const { asyncHandler } = require('../middleware/errorHandler');
const { authLimiter } = require('../middleware/rateLimiter');
const { registerRules, loginRules, handleValidation } = require('../utils/validators');
const auth = require('../controllers/auth.controller');

const router = Router();

router.post(
  '/register',
  authLimiter,
  registerRules,
  handleValidation,
  asyncHandler(auth.register)
);
router.post('/login', authLimiter, loginRules, handleValidation, asyncHandler(auth.login));
router.post('/refresh', asyncHandler(auth.refresh));
router.post('/logout', asyncHandler(auth.logout));

module.exports = router;
