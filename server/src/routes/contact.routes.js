const express = require('express');
const { z } = require('zod');
const authMiddleware = require('../middleware/auth');
const validate = require('../middleware/validate');
const { submitMessage, getAll, remove } = require('../controllers/contact.controller');

const router = express.Router();

const contactSchema = z.object({
  name: z.string().min(1, 'الاسم مطلوب'),
  email: z.string().email('البريد الإلكتروني غير صالح'),
  message: z.string().min(1, 'الرسالة مطلوبة'),
});

// Public
router.post('/', validate(contactSchema), submitMessage);

// Admin only
router.get('/messages', authMiddleware, getAll);
router.delete('/messages/:id', authMiddleware, remove);

module.exports = router;
