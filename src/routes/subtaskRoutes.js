const express = require('express');
const router = express.Router();
const subtaskController = require('../controller/subtaskController');

// Subtask Routes (Direct access)
router.patch('/:id', subtaskController.updateSubtask);
router.delete('/:id', subtaskController.deleteSubtask);

module.exports = router;
