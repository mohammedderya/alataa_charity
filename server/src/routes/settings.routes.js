const express = require('express');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const { getSettings, updateSettings } = require('../controllers/settings.controller');

const router = express.Router();

// Public
router.get('/', getSettings);

// Admin only – accept logo and about image uploads
router.put(
  '/',
  authMiddleware,
  upload.fields([
    { name: 'logoImage', maxCount: 1 },
    { name: 'aboutImage', maxCount: 1 },
    { name: 'donationQrCode', maxCount: 1 },
  ]),
  updateSettings
);

module.exports = router;
