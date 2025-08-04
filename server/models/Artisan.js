const mongoose = require('mongoose');

const artisanSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    storeName: {
        type: String,
        required: true,
        unique: true,
    },
    bio: {
        type: String,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

const Artisan = mongoose.model('Artisan', artisanSchema);
module.exports = Artisan;