const express = require('express');
const { z } = require('zod');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');
const { getAll, create, update, remove } = require('../controllers/partner.controller');

const router = express.Router();

const partnerSchema = z.object({
  title: z.string().min(1, 'العنوان مطلوب'),
  description: z.string().min(1, 'الوصف مطلوب'),
  discount: z.string().min(1, 'الخصم مطلوب'),
  contact: z.string().optional(),
});

// Public
router.get('/', getAll);

// Admin only
router.post('/', authMiddleware, validate(partnerSchema), create);
router.put('/:id', authMiddleware, update);
router.delete('/:id', authMiddleware, remove);

module.exports = router;
