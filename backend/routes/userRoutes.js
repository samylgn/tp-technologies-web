const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/', userController.login);
router.post('/login', userController.login);
router.post('/logout', userController.logout);
router.get('/me', requireAuth, userController.getMe);
router.post('/panier', requireAuth, userController.acheterPanier);
router.get('/achats', requireAuth, userController.getAchats);

module.exports = router;
