// ZHoppers signalserver (uden afhængigheder, Node 18+).
// En lille "telefonbog": den husker en 6-cifret kode i 10 minutter, så spillere kan finde hinanden.
// Selve spillet kører direkte mellem spillerne. Spildata går IKKE gennem serveren.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.PORT || 8787);
const ORIGIN = process.env.ALLOW_ORIGIN || '*'; // fx https://claude.ai eller dit eget domæne
const TTL = 10 * 60 * 1000;
const MAX = 12000;       // bytes pr. besked
const MAX_ROOMS = 500;
const PUB = process.env.PUBLIC_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), 'public'); // spillet kan ligge her
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const rooms = new Map(); // kode -> {offer, answer, exp}
const hits = new Map();  // ip -> {n, t}

const CORS = {
  'access-control-allow-origin': ORIGIN,
  'access-control-allow-methods': 'GET,POST,OPTIONS',
  'access-control-allow-headers': 'content-type',
};
const send = (res, status, o) => { res.writeHead(status, { ...CORS, 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
const body = (req) => new Promise((ok) => {
  let s = ''; req.on('data', (c) => { s += c; if (s.length > MAX + 200) req.destroy(); });
  req.on('end', () => { try { ok(JSON.parse(s)); } catch { ok(null); } });
});
const limited = (ip) => { // højst 60 kald i minuttet pr. adresse
  const now = Date.now(), h = hits.get(ip) || { n: 0, t: now };
  if (now - h.t > 60000) { h.n = 0; h.t = now; }
  h.n++; hits.set(ip, h); return h.n > 60;
};
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of rooms) if (v.exp < now) rooms.delete(k);
  for (const [k, v] of hits) if (now - v.t > 60000) hits.delete(k);
}, 30000).unref();

http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, CORS); return res.end(); }
  const ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.socket.remoteAddress;
  const p = new URL(req.url, 'http://x').pathname.split('/').filter(Boolean);
  if (req.method === 'GET' && (p.length === 0 || p[0] === 'index.html' || p[0] === 'three.min.js')) {
    const f = path.join(PUB, p[0] || 'index.html');
    if (fs.existsSync(f)) { res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'text/plain', 'cache-control': 'no-cache' }); return fs.createReadStream(f).pipe(res); }
  }
  if (p[0] === 'health') return send(res, 200, { ok: 1, rooms: rooms.size });
  if (limited(ip)) return send(res, 429, { error: 'for mange' });
  const now = Date.now();
  if (req.method === 'POST' && p[0] === 'host') {
    const b = await body(req);
    if (!b || typeof b.offer !== 'string' || b.offer.length > MAX) return send(res, 400, { error: 'bad' });
    if (rooms.size >= MAX_ROOMS) return send(res, 503, { error: 'fuld' });
    for (let i = 0; i < 30; i++) {
      const code = String(100000 + Math.floor(Math.random() * 900000));
      if (rooms.has(code)) continue;
      rooms.set(code, { offer: b.offer, answer: null, exp: now + TTL });
      return send(res, 200, { code });
    }
    return send(res, 503, { error: 'fuld' });
  }
  const r = rooms.get(p[1]);
  if (!r || r.exp < now) return send(res, 404, { error: 'nocode' });
  if (p[0] === 'offer' && req.method === 'GET') return send(res, 200, { offer: r.offer });
  if (p[0] === 'answer' && req.method === 'POST') {
    const b = await body(req);
    if (!b || typeof b.answer !== 'string' || b.answer.length > MAX || r.answer) return send(res, 400, { error: 'bad' });
    r.answer = b.answer; return send(res, 200, { ok: 1 });
  }
  if (p[0] === 'answer' && req.method === 'GET') {
    if (!r.answer) return send(res, 200, { pending: 1 });
    rooms.delete(p[1]); return send(res, 200, { answer: r.answer });
  }
  send(res, 404, { error: 'nope' });
}).listen(PORT, () => console.log('ZHoppers signalserver lytter på port ' + PORT));
