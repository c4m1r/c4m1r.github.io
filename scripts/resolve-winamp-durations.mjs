import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

const path = 'src/apps/mediaplayer/playlist.ts';
const source = readFileSync(path, 'utf8');
let count = 0;
const updated = source.replace(/durationLabel: "--:--",\s*src: new URL\(("(?:[^"\\]|\\.)*"), import\.meta\.url\)\.href,/g, (entry, literal) => {
  const file = resolve('src/apps/mediaplayer', JSON.parse(literal));
  const seconds = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', file], { encoding: 'utf8' }).trim());
  if (!Number.isFinite(seconds) || seconds <= 0) throw new Error('Invalid duration: ' + file);
  const total = Math.floor(seconds);
  const label = Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
  count++;
  return entry.replace('"--:--"', JSON.stringify(label));
});
if (updated.includes('durationLabel: "--:--"')) throw new Error('Unresolved playlist durations');
if (updated !== source) writeFileSync(path, updated);
console.log('Resolved ' + count + ' playlist durations');
