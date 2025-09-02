const fs = require('fs');
const path = require('path');

fs.writeFile('example.txt', 'Hello, Ritika!', (err) => {
  if (err) throw err;  
  fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    fs.appendFile('example.txt', '\nAppended line.', (err) => {
      if (err) throw err;
      fs.stat('example.txt', (err, stats) => {
        if (err) throw err;
        
        fs.unlink('example.txt', (err) => {//delete file
          if (err) throw err;
        });
      });
    });
  });
});