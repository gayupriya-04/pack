const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// 1️⃣ Add a new book (POST)
router.post('/add', async (req, res) => {
    try {
        const book = new Book(req.body);
        await book.save();
        res.status(201).json(book);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// 2️⃣ Get all books (GET)
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3️⃣ Update a book by ID (PUT)
router.put('/update/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(book);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// 4️⃣ Delete a book by ID (DELETE)
router.delete('/delete/:id', async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book deleted successfully ✅" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;
