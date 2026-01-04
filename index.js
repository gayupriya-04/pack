const bookRoutes = require('./routes/bookRoutes');
const express = require('express');
const connectDB = require('./config/db'); // import db connection

const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON
app.use(express.json());
app.use('/books', bookRoutes);


app.get('/', (req, res) => {
    res.send("Library Management API is running 📚");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
