const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const chat = require('./api/chat');

const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) process.loadEnvFile(envPath);
const publicDir = path.join(__dirname, 'public');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/api/chat') {
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 16000) { res.writeHead(413); res.end(); return; }
    }
    try { req.body = raw ? JSON.parse(raw) : {}; }
    catch { res.writeHead(400, { 'Content-Type': 'application/json' }); res.end('{"error":"รูปแบบข้อมูลไม่ถูกต้อง"}'); return; }
    res.status = code => { res.statusCode = code; return res; };
    res.json = data => { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(data)); };
    await chat(req, res);
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
  const files = { '/': 'index.html', '/index.html': 'index.html', '/style.css': 'style.css', '/app.js': 'app.js', '/seal.png': 'seal.png' };
  const routes = ['/home', '/courses', '/admissions', '/student-services', '/contact', '/chat'];
  const name = routes.includes(pathname.replace(/\/$/, '')) ? 'index.html' : files[pathname];
  if (!name) { res.writeHead(404); res.end('Not found'); return; }
  res.setHeader('Content-Type', types[path.extname(name)]);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method === 'HEAD') { res.end(); return; }
  fs.createReadStream(path.join(publicDir, name)).pipe(res);
});
const port = Number(process.env.PORT) || 3000;
server.listen(port, '127.0.0.1', () => console.log('เปิด http://localhost:' + port));
