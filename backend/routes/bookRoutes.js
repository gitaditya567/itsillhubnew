const express = require('express');
const router = express.Router();
const { getBooks, createBook, downloadBook, deleteBook } = require('../controllers/bookController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/fileUpload');

router.route('/')
    .get(getBooks)
    .post(protect, admin, upload.fields([{ name: 'coverImage', maxCount: 1 }, { name: 'pdfFile', maxCount: 1 }]), createBook);

router.route('/download/:id').get(downloadBook);
router.route('/:id').delete(protect, admin, deleteBook);

module.exports = router;
