const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const fs = require('fs');
const { processEvent } = require('./processing/engine');

// The file we watch. At the hotel we will point this at the real source.
const WATCH_FILE = path.join(__dirname, '..', 'door-events.log');

if (!fs.existsSync(WATCH_FILE)) fs.writeFileSync(WATCH_FILE, '');

let position = fs.statSync(WATCH_FILE).size;
console.log('Watching', WATCH_FILE);

fs.watchFile(WATCH_FILE, { interval: 1000 }, (curr) => {
  if (curr.size < position) position = 0;
  if (curr.size === position) return;

  const stream = fs.createReadStream(WATCH_FILE, {
    start: position,
    end: curr.size - 1,
    encoding: 'utf8',
  });

  let text = '';
  stream.on('data', (chunk) => (text += chunk));
  stream.on('end', () => {
    position = curr.size;
    text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .forEach((line) => {
        console.log(processEvent({ cardId: line, readerId: 'reader-5' }));
      });
  });
});
