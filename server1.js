
const express = require('express');
const fs = require('fs');

const app = express();

// Welcome page
app.get('/', (req, res) => {
    fs.readFile('index.html', (err, data) => {
        res.send(data);
    });
});

// Services page
app.get('/services', (req, res) => {
    fs.readFile('services.html', (err, data) => {
        res.send(data);
    });
});

// Gallery page
app.get('/gallery', (req, res) => {
    fs.readFile('gallery.html', (err, data) => {
        res.send(data);
    });
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
