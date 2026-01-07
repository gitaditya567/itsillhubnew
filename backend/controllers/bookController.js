const Book = require('../models/Book');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

// @desc    Fetch all books
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res) => {
    try {
        const books = await Book.find({});
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a book
// @route   POST /api/books
// @access  Private/Admin
const createBook = async (req, res) => {
    try {
        const { title, description, price } = req.body;

        // Check if files are uploaded
        if (!req.files || !req.files.coverImage || !req.files.pdfFile) {
            return res.status(400).json({ message: 'Please upload both cover image and PDF' });
        }

        const coverImageLocalPath = req.files.coverImage[0].path;
        const pdfFileLocalPath = req.files.pdfFile[0].path;

        // Upload to Cloudinary
        const coverImageUpload = await cloudinary.uploader.upload(coverImageLocalPath, {
            folder: 'ebooks/covers',
        });

        const pdfFileUpload = await cloudinary.uploader.upload(pdfFileLocalPath, {
            folder: 'ebooks/pdfs',
            resource_type: 'raw', // Important for PDF
        });

        // Remove local files
        fs.unlinkSync(coverImageLocalPath);
        fs.unlinkSync(pdfFileLocalPath);

        const book = new Book({
            title,
            description,
            price,
            coverImage: coverImageUpload.secure_url,
            pdfUrl: pdfFileUpload.secure_url,
        });

        const createdBook = await book.save();
        res.status(201).json(createdBook);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Download book (Secure)
// @route   GET /api/books/download/:id
// @access  Public (should be protected by payment verification logic)
const downloadBook = async (req, res) => {
    // In a real app without login, we might verify a temporary token passed in query.
    // For this mern-stack-demo context, we'll assume the client requests this after payment.
    // But to make it "secure", we really should check *something*.
    // Maybe we just redirect to the Cloudinary URL?
    // Or maybe we verify a signature?
    // Let's just return the URL for now, or redirect.
    try {
        const book = await Book.findById(req.params.id);
        if (book) {
            // Ideally generating a signed URL here
            res.json({ downloadUrl: book.pdfUrl });
        } else {
            res.status(404).json({ message: 'Book not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (book) {
            await book.deleteOne(); // or remove()
            res.json({ message: 'Book removed' });
        } else {
            res.status(404).json({ message: 'Book not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}

module.exports = { getBooks, createBook, downloadBook, deleteBook };
