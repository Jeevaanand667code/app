const express = require('express');
const router = express.Router();
const { summarizeProject, suggestSubtasks } = require('../controllers/aiController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/summarize-project', authMiddleware, summarizeProject);
router.post('/suggest-subtasks', authMiddleware, suggestSubtasks);

module.exports = router;
