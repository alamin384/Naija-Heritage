const { Router } = require('express');
const { asyncHandler } = require('../middleware/errorHandler');
const lesson = require('../controllers/lesson.controller');

const router = Router();

router.get('/:tribe/:level', asyncHandler(lesson.listLessons));

module.exports = router;
