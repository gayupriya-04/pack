const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    publishedYear: {
        type: Number
    },
    genre: {
        type: String
    }
});

module.exports = mongoose.model('Book', bookSchema);
// Add a sample book
app.get('/add-sample-book', async (req, res) => {
    try {
        const sampleBook = new Book({
            title: "Harry Potter and the Philosopher's Stone",
            author: "J.K. Rowling",
            publishedYear: 1997,
            genre: "Fantasy"
        });

        await sampleBook.save();
        res.send("Sample book added successfully ✅");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error adding book ❌");
    }
});
