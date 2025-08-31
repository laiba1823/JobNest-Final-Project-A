// index.js (root of backend)
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;
const collectionRoute = require('./getCollectionCounts.js'); // ✅ Correct path

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/', collectionRoute);

// Server start
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);

});