const { Router } = require('express');
const { asyncHandler } = require('../middleware/errorHandler');
const tribe = require('../controllers/tribe.controller');

const router = Router();

router.get('/', asyncHandler(tribe.listTribes));
router.get('/:id', asyncHandler(tribe.getTribe));

module.exports = router;
