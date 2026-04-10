const express = require('express');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const { getAll, create, update, remove } = require('../controllers/staff.controller');

const router = express.Router();

// Public
router.get('/', getAll);

// Admin only
router.post('/', authMiddleware, upload.single('image'), create);
router.put('/:id', authMiddleware, upload.single('image'), update);
router.delete('/:id', authMiddleware, remove);

module.exports = router;
