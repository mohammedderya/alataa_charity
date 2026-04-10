const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  getSchedule,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} = require('../controllers/schedule.controller');

const router = express.Router();

// Public
router.get('/', getSchedule);

// Admin only
router.post('/', authMiddleware, createSchedule);
router.put('/:id', authMiddleware, updateSchedule);
router.delete('/:id', authMiddleware, deleteSchedule);

module.exports = router;
