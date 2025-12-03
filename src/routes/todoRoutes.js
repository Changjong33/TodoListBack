const express = require('express');
const router = express.Router();
const todoController = require('../controller/todoController');
const subtaskController = require('../controller/subtaskController');

// Todo Routes
router.get('/', todoController.getTodos);
router.post('/', todoController.createTodo);
router.put('/reorder', todoController.reorderTodos); // Specific path before :id
router.patch('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

// Subtask Creation (Nested under Todo)
router.post('/:id/subtasks', subtaskController.createSubtask);

module.exports = router;
