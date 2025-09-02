// const fetch = require('node-fetch');//this is available but fetch keyword is conflicting with default fetch of nodejs
import fetch from 'node-fetch'; // Using older module using 'import'

async function fetchGooglePage() {
  try {
    const response = await fetch('https://www.google.com');

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const html = await response.text();
    console.log('Fetched Google homepage HTML:\n');
    console.log(html.slice(0, 500));
  } catch (error) {
    console.error('Error fetching Google page:', error.message);
  }
}

fetchGooglePage();