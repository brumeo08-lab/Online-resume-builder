const express = require('express');
const app = express();
app.use(express.json());

// In-memory test data store
let totalVisits = 0;
const visitors = []; // Stores { username, timestamp }

// Endpoint to record a visit
app.post('/api/visit', (req, res) => {
  const username = req.body.username || 'Guest';
  totalVisits += 1;
  
  visitors.push({
    username,
    timestamp: new Date().toLocaleTimeString()
  });

  res.json({ totalVisits, visitors });
});

// Endpoint to fetch current stats
app.get('/api/stats', (req, res) => {
  res.json({ totalVisits, visitors });
});

// Serve the test frontend
app.use(express.static('public'));

app.listen(3000, () => {
  console.log('Test tracker running at http://localhost:3000');
});