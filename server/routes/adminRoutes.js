const express = require('express');
const router = express.Router();
const {
    getUsers,
    getUnverifiedArtisans,
    verifyArtisan,
    getUnapprovedProducts,
    approveProduct
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/users').get(protect, admin, getUsers);
router.route('/artisans/unverified').get(protect, admin, getUnverifiedArtisans);
router.route('/artisans/:id/verify').put(protect, admin, verifyArtisan);
router.route('/products/unapproved').get(protect, admin, getUnapprovedProducts);
router.route('/products/:id/approve').put(protect, admin, approveProduct);

module.exports = router;