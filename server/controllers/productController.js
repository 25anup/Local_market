const Product = require('../models/Product');

// @desc    Fetch all approved products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    const products = await Product.find({ isApproved: true });
    res.json(products);
};

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product && product.isApproved) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found or not approved' });
    }
};

// @desc    Create a product (by an artisan)
// @route   POST /api/products
// @access  Private (Artisan)
const createProduct = async (req, res) => {
    const { name, description, image, category, price, countInStock } = req.body;

    const product = new Product({
        artisan: req.user._id,
        name,
        description,
        image,
        category,
        price,
        countInStock,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
};

// @desc    Update a product (by an artisan)
// @route   PUT /api/products/:id
// @access  Private (Artisan)
const updateProduct = async (req, res) => {
    const { name, description, image, category, price, countInStock } = req.body;
    const product = await Product.findById(req.params.id);

    if (product && product.artisan.toString() === req.user._id.toString()) {
        product.name = name || product.name;
        product.description = description || product.description;
        product.image = image || product.image;
        product.category = category || product.category;
        product.price = price || product.price;
        product.countInStock = countInStock || product.countInStock;
        product.isApproved = false; // Reset approval status on update

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404).json({ message: 'Product not found or user not authorized' });
    }
};
const deleteProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product && product.artisan.toString() === req.user._id.toString()) {
        await product.deleteOne();
        res.json({ message: 'Product removed successfully' });
    } else {
        res.status(404).json({ message: 'Product not found or user not authorized' });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct, 
};