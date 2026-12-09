require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const CORS = { 'Access-Control-Allow-Origin': '*' };

function sendText(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...CORS });
  res.end(text);
}

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...CORS });
  res.end(JSON.stringify(value, null, 2));
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);
  console.log(`${req.method} ${req.url}`);

  if (req.method === 'GET' && pathname === '/') {
    sendText(res, 200, 'Welcome');
  } else if (req.method === 'GET' && pathname === '/time') {
    const now = new Date();
    sendJson(res, 200, { time: now.toLocaleTimeString(), iso: now.toISOString() });
  } else if (req.method === 'GET' && pathname === '/data') {
    fs.readFile(DATA_FILE, 'utf8', (err, contents) => {
      if (err) return sendJson(res, 500, { error: 'Could not read data.json' });
      try { sendJson(res, 200, JSON.parse(contents)); }
      catch { sendJson(res, 500, { error: 'data.json is not valid JSON' }); }
    });
  } else {
    sendJson(res, 404, { error: 'Not found', path: pathname });
  }
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
