const Database = require('better-sqlite3');
const path = require('path');

// This makes a notebook file called events.db
const db = new Database(path.join(__dirname, '..', '..', 'events.db'));

// This makes the page with columns, but only if it isn't there yet
db.exec(`
  CREATE TABLE IF NOT EXISTS room_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    card_id TEXT NOT NULL,
    room TEXT NOT NULL,
    event_type TEXT NOT NULL,
    created_at TEXT NOT NULL
  )
`);

// Write one new line in the notebook
function saveEvent(cardId, room, eventType) {
  const stmt = db.prepare(
    'INSERT INTO room_events (card_id, room, event_type, created_at) VALUES (?, ?, ?, ?)'
  );
  return stmt.run(cardId, room, eventType, new Date().toISOString());
}

// Read the last lines from the notebook
function getRecentEvents(limit = 10) {
  return db
    .prepare('SELECT * FROM room_events ORDER BY id DESC LIMIT ?')
    .all(limit);
}

module.exports = { saveEvent, getRecentEvents };