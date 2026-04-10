const express = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { login } = require('../controllers/auth.controller');

const router = express.Router();

const loginSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صالح'),
  password: z.string().min(1, 'كلمة المرور مطلوبة'),
});

router.post('/login', validate(loginSchema), login);

module.exports = router;
