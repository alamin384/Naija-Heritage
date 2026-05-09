const { Router } = require('express');
const { asyncHandler } = require('../middleware/errorHandler');
const { requireAuth } = require('../middleware/auth');
const rec = require('../controllers/recommendation.controller');

const router = Router();

router.use(requireAuth);

router.get('/', asyncHandler(rec.recommendations));

module.exports = router;
