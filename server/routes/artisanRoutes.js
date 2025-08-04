const express = require('express');
const router = express.Router();
const { registerArtisan, getArtisanProducts, getAllArtisans } = require('../controllers/artisanController');
const { protect, artisan } = require('../middleware/authMiddleware');

router.route('/').get(getAllArtisans);
router.route('/register').post(protect, registerArtisan);
router.route('/products').get(protect, artisan, getArtisanProducts);

module.exports = router;