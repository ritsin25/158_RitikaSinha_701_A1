const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send("Hello from Express!");
});

// "scripts": {
//     "server": "nodemon q8.js",
//     "test": "nodemon views/test_q8.js",
//     "node_run":"nodemon q8.js",
//     "clean": "echo \"Cleaning up...\"",
//     "hello": "echo \"Hello, Ritika! Your script is running.\""    
//   },

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
