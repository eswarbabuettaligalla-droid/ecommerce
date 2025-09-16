const express = require('express');
const path = require('path');

const app = express();
const PORT = 7000;

// Serve static files from the Ecommerce-Website directory
app.use(express.static(__dirname));

// Fallback to index.html for any route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
