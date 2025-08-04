const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract token from header
            token = req.headers.authorization.split(' ')[1];

            // ✅ Verify token with expected algorithm
            const decoded = jwt.verify(token, process.env.JWT_SECRET, {
                algorithms: ['HS256'], // Explicit algorithm
            });

            // Fetch user and attach to request
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            console.error('Token verification failed:', error);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

const artisan = (req, res, next) => {
    if (req.user && req.user.isArtisan) {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an artisan' });
    }
};

module.exports = { protect, admin, artisan };
