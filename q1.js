const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname, 'views', 'que1.html'));
});
app.get('/gethello', (req, res) => {
    res.send("Hello NodeJS!!");
});
app.listen(PORT)