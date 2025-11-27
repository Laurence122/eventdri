const express = require('express');
const mongoose = require('mongoose');
const config = require('./config');
const app = require('./app');

const PORT = process.env.PORT || 3000;

mongoose.connect(config.database.url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Database connected successfully');
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
})
.catch(err => {
    console.error('Database connection error:', err);
});