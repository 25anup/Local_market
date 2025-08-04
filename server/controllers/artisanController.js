const Artisan = require('../models/Artisan');
const User = require('../models/User');
const Product = require('../models/Product');

// @desc    Register a new artisan
// @route   POST /api/artisans/register
// @access  Private (Artisan)
const registerArtisan = async (req, res) => {
    const { storeName, bio } = req.body;
    const user = req.user;

    // Check if user is already an artisan
    const artisanExists = await Artisan.findOne({ user: user._id });
    if (artisanExists) {
        return res.status(400).json({ message: 'User is already an artisan' });
    }

    const artisan = new Artisan({
        user: user._id,
        storeName,
        bio,
    });

    const createdArtisan = await artisan.save();

    // Update the user model to reflect artisan status
    user.isArtisan = true;
    await user.save();

    res.status(201).json(createdArtisan);
};

// @desc    Get all products for the logged-in artisan
// @route   GET /api/artisans/products
// @access  Private (Artisan)
const getArtisanProducts = async (req, res) => {
    const products = await Product.find({ artisan: req.user._id });
    res.json(products);
};

// @desc    Get all artisans
// @route   GET /api/artisans
// @access  Public
const getAllArtisans = async (req, res) => {
    const artisans = await Artisan.find({ isVerified: true }).populate('user', 'name');
    res.json(artisans);
};

module.exports = {
    registerArtisan,
    getArtisanProducts,
    getAllArtisans
};