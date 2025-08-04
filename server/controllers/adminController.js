const User = require('../models/User');
const Artisan = require('../models/Artisan');
const Product = require('../models/Product');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
const getUsers = async (req, res) => {
    const users = await User.find({});
    res.json(users);
};

// @desc    Get all unverified artisans
// @route   GET /api/admin/artisans/unverified
// @access  Private (Admin)
const getUnverifiedArtisans = async (req, res) => {
    const artisans = await Artisan.find({ isVerified: false }).populate('user', 'name email');
    res.json(artisans);
};

// @desc    Verify an artisan
// @route   PUT /api/admin/artisans/:id/verify
// @access  Private (Admin)
const verifyArtisan = async (req, res) => {
    const artisan = await Artisan.findById(req.params.id);

    if (artisan) {
        artisan.isVerified = true;
        const updatedArtisan = await artisan.save();
        res.json(updatedArtisan);
    } else {
        res.status(404).json({ message: 'Artisan not found' });
    }
};

// @desc    Get all unapproved products
// @route   GET /api/admin/products/unapproved
// @access  Private (Admin)
const getUnapprovedProducts = async (req, res) => {
    const products = await Product.find({ isApproved: false }).populate('artisan', 'name storeName');
    res.json(products);
};

// @desc    Approve a product
// @route   PUT /api/admin/products/:id/approve
// @access  Private (Admin)
const approveProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        product.isApproved = true;
        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

module.exports = {
    getUsers,
    getUnverifiedArtisans,
    verifyArtisan,
    getUnapprovedProducts,
    approveProduct,
};