const express = require('express');
const router = express.Router();
const bouquetController = require('../controllers/bouquetController');
const { checkAuthOptional } = require('../middleware/authMiddleware');

router.get('/', checkAuthOptional, bouquetController.getAllBouquets);
router.post('/', bouquetController.createBouquet);
router.put('/:id', bouquetController.updateBouquet);
router.delete('/:id', bouquetController.deleteBouquet);
router.get('/:id/likes', bouquetController.getBouquetLikes);

module.exports = router;
