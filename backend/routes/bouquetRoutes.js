const express = require('express');
const router = express.Router();
const bouquetController = require('../controllers/bouquetController');
const { checkAuthOptional, requireAuth, requireRole } = require('../middleware/authMiddleware');

router.get('/', checkAuthOptional, bouquetController.getAllBouquets);
router.post('/', requireAuth, requireRole('employe'), bouquetController.createBouquet);
router.put('/:id', requireAuth, requireRole('employe'), bouquetController.updateBouquet);
router.delete('/:id', requireAuth, requireRole('employe'), bouquetController.deleteBouquet);
router.get('/:id/likes', bouquetController.getBouquetLikes);

module.exports = router;
