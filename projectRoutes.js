const express = require('express');
const router = express.Router();
const { getProjects, createProject } = require('../controllers/projectController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/', getProjects);
router.post('/', authMiddleware, createProject);

module.exports = router;
