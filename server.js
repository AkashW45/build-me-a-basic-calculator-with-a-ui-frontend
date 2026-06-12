const express = require('express');
const path = require('path');

const app = express();
const PORT = 8000;
const HOST = '0.0.0.0';

// Health endpoint – pure liveness probe, no dependencies
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Serve static files from the 'static' directory
app.use(express.static(path.join(__dirname, 'static')));

// Fallback: serve index.html for any route not matched (SPA pattern)
// and ensure the root path '/' returns the page
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'static', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Calculator UI server running at http://${HOST}:${PORT}`);
});
