const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./models/Book');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const seedBooks = async () => {
    try {
        // Check if books exist
        const count = await Book.countDocuments();
        if (count > 0) {
            console.log('Books already exist, skipping seed.');
            process.exit();
        }

        const sampleBooks = [
            {
                title: 'The Great Gatsby',
                description: 'The story of the fabulously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.',
                price: 99,
                coverImage: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg', // Cloudinary demo image
                pdfUrl: 'https://res.cloudinary.com/demo/image/upload/v1/samples/cloudinary_icon.pdf', // Cloudinary demo PDF
            },
            {
                title: 'JavaScript: The Good Parts',
                description: 'Unearthing the ruggeder-than-rubies nature of the very best language features.',
                price: 499,
                coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/JavaScript-logo.png/600px-JavaScript-logo.png',
                pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', // Public dummy PDF
            },
            {
                title: 'Clean Code',
                description: 'A Handbook of Agile Software Craftsmanship.',
                price: 899,
                coverImage: 'https://m.media-amazon.com/images/I/41jEbK-jG+L.jpg',
                pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            }
        ];

        await Book.insertMany(sampleBooks);
        console.log('Sample Books Added!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedBooks();
