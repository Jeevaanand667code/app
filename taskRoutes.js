const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  toggleSubtask,
  deleteTask
} = require('../controllers/taskController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Public read or authenticated read
router.get('/', getTasks);
router.post('/', authMiddleware, createTask);
router.put('/:id', authMiddleware, updateTask);
router.patch('/:id/status', authMiddleware, updateTaskStatus);
router.patch('/:id/subtasks/:subtaskId', authMiddleware, toggleSubtask);
router.delete('/:id', authMiddleware, deleteTask);

module.exports = router;
