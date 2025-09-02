const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('static_files'));

app.get('/static_files/static1', (req, res) => {
    res.sendFile(path.join(__dirname, 'static_files', 'static1.html'));
});

app.get('/static_files/static2', (req, res) => {
    res.sendFile(path.join(__dirname, 'static_files', 'static2.html'));
});

app.get('/static_files/static3', (req, res) => {
    res.sendFile(path.join(__dirname, 'static_files', 'static3.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});