// Print current file and directory
console.log('Current file:', __filename);
console.log('Current directory:', __dirname);

// Use setTimeout to delay execution
setTimeout(() => {
  console.log('This message appears after 2 seconds');
}, 2000);

// Use setInterval to repeat a message
let count = 0;
const intervalId = setInterval(() => {
  console.log('Repeating message:', ++count);
  if (count === 3) clearInterval(intervalId); // Stop after 3 times
}, 1000);

// Access process info
console.log('Process ID:', process.pid);
console.log('Node version:', process.version);

// Use Buffer to handle binary data
const buf = Buffer.from('Ritika');
console.log('Buffer content:', buf);
console.log('Buffer as string:', buf.toString());