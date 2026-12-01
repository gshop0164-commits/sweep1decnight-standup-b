// Standup Alibi Sprint — variant B: the Wi-Fi router takes a joint holiday.
// A tiny Node 22 program (stdlib only) that writes a one-line standup excuse
// to entry.txt inside the output directory.
import * as fs from 'node:fs';
import * as path from 'node:path';

// The excuse: the router went on "cuti bersama" and took the standup with it.
const excuse =
  'My Wi-Fi router declared a joint holiday and took the day off, so I could not join standup — I was offline in solidarity.';

const LIMIT = 180;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function checkLength(text: string): void {
  // Length gate first: the bounty allows 1–180 characters.
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`bad length ${text.length}, need 1–${LIMIT}`);
  }
}

function checkSingleLine(text: string): void {
  // One line means no line breaks of either flavour.
  if (/\r|\n/.test(text)) throw new Error('line breaks are not allowed');
}

function checkNotBlank(text: string): void {
  if (text.trim() === '') throw new Error('line is blank');
}

checkLength(excuse);
checkSingleLine(excuse);
checkNotBlank(excuse);

fs.mkdirSync(outDir, { recursive: true });
const file = path.join(outDir, 'entry.txt');
fs.writeFileSync(file, excuse, { encoding: 'utf8' });

// Verify the round trip before declaring success.
const back = fs.readFileSync(file, { encoding: 'utf8' });
if (back !== excuse) throw new Error('file content does not match the excuse');
console.log(`entry.txt written: ${excuse.length} characters`);
