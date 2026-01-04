const mongoose = require('mongoose');
require('dotenv').config(); // this loads the .env file

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI); // must match the name in .env
        console.log("MongoDB connected successfully ✅");
    } catch (err) {
        console.error("MongoDB connection failed ❌", err);
        process.exit(1);
    }
};

module.exports = connectDB;
