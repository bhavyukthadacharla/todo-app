const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readTodos, writeTodos } = require('./store');

const router = express.Router();

// GET all todos
router.get('/', (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

// GET single todo by id
router.get('/:id', (req, res) => {
  const todos = readTodos();
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// POST create todo
router.post('/', (req, res) => {
  const { title, description, priority, dueDate } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ message: 'Title is required' });
  }
  const todos = readTodos();
  const newTodo = {
    id: uuidv4(),
    title: title.trim(),
    description: description || '',
    priority: priority || 'medium',
    dueDate: dueDate || null,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// PUT update todo
router.put('/:id', (req, res) => {
  const todos = readTodos();
  const index = todos.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Todo not found' });

  const updated = {
    ...todos[index],
    ...req.body,
    id: todos[index].id,
    createdAt: todos[index].createdAt,
    updatedAt: new Date().toISOString()
  };
  todos[index] = updated;
  writeTodos(todos);
  res.json(updated);
});

// DELETE todo
router.delete('/:id', (req, res) => {
  const todos = readTodos();
  const filtered = todos.filter(t => t.id !== req.params.id);
  if (filtered.length === todos.length) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  writeTodos(filtered);
  res.json({ message: 'Todo deleted successfully' });
});

module.exports = router;
