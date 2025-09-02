const fs = require('fs');//required for files
const path = require('path');//required for any path related operations
const archiver = require('archiver');//required for archiving any file or folder

const folderToZip = path.join(__dirname, 'static_files');
const outputZipPath = path.join(__dirname, 'static.zip');

const output = fs.createWriteStream(outputZipPath);//writable because we are making something new
const archive = archiver('zip', {//telling that we want to create a zip archive.
  zlib: { level: 9 } // Range is 0 to 9, 9 means best compression but slowest
});

output.on('close', () => {//Event triggered when  all data has been written and the file is complete.
  console.log(`ZIP file created: ${outputZipPath} (${archive.pointer()} total bytes)`);
});

archive.on('error', err => {
  throw err;
});

archive.pipe(output);//- Send the compressed data into the file located at outputZipPath.
archive.directory(folderToZip, false);//- folderToZip is the path to the folder you want to compress.
archive.finalize();//- This tells archiver that you’re done adding files.
//- It starts the actual compression and writing process.
