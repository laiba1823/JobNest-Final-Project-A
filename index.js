const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

const collectionRoutes = require('./Getcollection.js');

app.use(express.json());
app.use(cors());

// ✅ Add default root route
app.get("/", (req, res) => {
  res.send("🚀 JobNest Backend is running!");
});

// All admin APIs
app.use('/', collectionRoutes);

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});
