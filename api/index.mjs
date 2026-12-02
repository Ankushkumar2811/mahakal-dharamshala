import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const home = readFileSync(join(process.cwd(), 'site-source', 'home.html'), 'utf8');
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.end(home);
}
