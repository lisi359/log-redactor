// Fastest Log Secret Redactor (Node) — make.fun entry.
// Reads /input/<id>.in, writes /output/<id>.out. Three regex passes in
// brief order: keys, emails, cards. Works on latin1 so every input byte
// maps 1:1 to a char and non-ASCII bytes pass through untouched; the
// patterns are ASCII-only and \b/\d keep their ASCII meaning.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const KEYS = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAILS = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARDS = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

function solve(buf) {
  let text = buf.toString('latin1');
  if (text.includes('_')) text = text.replace(KEYS, '[KEY]');
  if (text.includes('@')) text = text.replace(EMAILS, '[EMAIL]');
  if (/\d/.test(text)) text = text.replace(CARDS, '[CARD]');
  return Buffer.from(text, 'latin1');
}

let files = null;
try { files = readdirSync('/input').filter(f => f.endsWith('.in')); } catch { files = null; }
if (files && files.length) {
  mkdirSync('/output', { recursive: true });
  for (const f of files) {
    writeFileSync('/output/' + f.slice(0, -3) + '.out', solve(readFileSync('/input/' + f)));
  }
} else {
  process.stdout.write(solve(readFileSync(0)));
}
