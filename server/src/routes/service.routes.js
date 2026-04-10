const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/service.controller');
const protect = require('../middleware/auth');

router.get('/', serviceController.getAll);

// Protected admin routes
router.post('/', protect, serviceController.create);
router.put('/:id', protect, serviceController.update);
router.delete('/:id', protect, serviceController.remove);

module.exports = router;
