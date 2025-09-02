// chatbot.js

function getBotResponse(input) {
  const normalized = input.trim().toLowerCase();

  // Static keyword-based responses
  if (normalized === 'gpa') return "GPA stands for Grade Point Average, a measure of academic performance.";
  if (normalized === 'mooc') return "MOOC means Massive Open Online Course—free and accessible to anyone online.";
  if (normalized === 'curriculum') return "A curriculum is a structured set of learning objectives and content.";
  if (normalized === 'pedagogy') return "Pedagogy refers to the method and practice of teaching.";
  if (normalized === 'literacy') return "Literacy is the ability to read, write, and comprehend information.";

  // Fallback keyword matching
  if (normalized.includes('study')) return "Try the Pomodoro technique: 25 minutes study, 5 minutes break.";
  if (normalized.includes('exam')) return "Practice with past papers and teach the material to someone else.";
  if (normalized.includes('plagiarism')) return "Always cite your sources and use a plagiarism checker before submitting.";

  return "I'm not sure about that. Try asking about study tips, exams, or academic tools.";
}

module.exports = { getBotResponse };