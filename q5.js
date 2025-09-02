const fs = require('fs');
const path = require('path');
const unzipper = require('unzipper');//unzipper for extracting zip files

const zipFilePath = path.join(__dirname, 'static.zip');
const extractToPath = path.join(__dirname, 'static_files_extracted');

if (!fs.existsSync(extractToPath)) {
  fs.mkdirSync(extractToPath);
}

// Start extraction
fs.createReadStream(zipFilePath)//readable because we are reading an existing file
  .pipe(unzipper.Extract({ path: extractToPath }))
  .on('close', () => {
    console.log(`Extraction complete to: ${extractToPath}`);
  })
  .on('error', err => {
    console.error('Error during extraction:', err);
  });