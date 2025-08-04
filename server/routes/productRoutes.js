const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');
const { protect, artisan } = require('../middleware/authMiddleware');

router.route('/').get(getProducts).post(protect, artisan, createProduct);
router.route('/:id')
    .get(getProductById)
    .put(protect, artisan, updateProduct)
    .delete(protect, artisan, deleteProduct); 

module.exports = router;
