const fs = require('fs');
const util = require('util');//makes async easy
const path = require('path');

const unlinkAsync = util.promisify(fs.unlink);//promisify used to convert callback based function into a promise(returns something that can be awaited)(used with async await)
//fs.unlink is used to delete a file(not folder)
const filePath = path.join(__dirname, 'sample.txt');

// Step 3: Call the promisified function
async function deleteFile() {
  try {
    await unlinkAsync(filePath);//delete karne tak wait karega
    console.log(`File deleted: ${filePath}`);
  } catch (err) {
    console.error(`Failed to delete file: ${err.message}`);
  }
}
deleteFile();