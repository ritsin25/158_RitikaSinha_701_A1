const readline = require('readline');
const { getBotResponse } = require('./views/chatbot');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: 'You> '
});

console.log("Education Chatbot is ready. Type a keyword (e.g., 'GPA', 'study', 'exam') or 'exit' to quit.");
rl.prompt();

rl.on('line', (line) => {
  const input = line.trim();
  if (input.toLowerCase() === 'exit') {
    console.log("Chatbot> Goodbye!");
    rl.close();
    return;
  }

  const reply = getBotResponse(input);
  console.log(`Chatbot> ${reply}`);
  rl.prompt();
});