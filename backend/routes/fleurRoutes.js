const express = require('express');
const router = express.Router();
const fleurController = require('../controllers/fleurController');
const { checkAuthOptional } = require('../middleware/authMiddleware');

router.get('/', checkAuthOptional, fleurController.getAllFleurs);

module.exports = router;
