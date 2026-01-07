const mongoose = require('mongoose');

const bookSchema = mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        coverImage: { type: String, required: true }, // Cloudinary URL
        pdfUrl: { type: String, required: true }, // Cloudinary URL
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Book', bookSchema);
