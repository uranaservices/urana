// Import the Express.js framework
// We will need to install this!
const express = new require('express');
const app = express();

// Define a "route" or URL that the server will respond to
// This responds to requests at the root URL (/)
app.get('/', (req, res) => {
  res.send('Hello, Urana Services!');
});

// Get the port number from the environment variable
// Firebase App Hosting will set this for you
const PORT = process.env.PORT || 8080;

// Start the server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});