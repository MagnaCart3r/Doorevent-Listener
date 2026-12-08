const { saveEvent } = require('../database/db');
const { sendSlackAlert } = require('../notification/slack');

// Which reader sits in which room. Change these to match your real rooms.
const READER_TO_ROOM = {
  'reader-1': 'Room 1',
  'reader-2': 'Room 2',
  'reader-5': 'Room 5',
};

// Taps closer together than this many seconds count as one tap
const DUPLICATE_SECONDS = 5;

// The teacher's memory of recent taps
const lastSeen = {};

function processEvent(rawEvent) {
  // Job 1: check the tap is real
  if (!rawEvent || typeof rawEvent.cardId !== 'string' || rawEvent.cardId.trim() === '') {
    return { ok: false, reason: 'Bad card number' };
  }
  const cardId = rawEvent.cardId.trim().toUpperCase();

  // Job 2: find the room
  const room = READER_TO_ROOM[rawEvent.readerId];
  if (!room) {
    return { ok: false, reason: 'Unknown reader' };
  }

  // Job 3: ignore repeats
  const key = cardId + '|' + room;
  const now = Date.now();
  if (lastSeen[key] && now - lastSeen[key] < DUPLICATE_SECONDS * 1000) {
    return { ok: false, reason: 'Duplicate tap' };
  }
  lastSeen[key] = now;

  // Job 4: write it in the notebook
  saveEvent(cardId, room, 'ENTRY');

  // Job 5: tell Slack
  const result = { ok: true, cardId, room, eventType: 'ENTRY' };
  sendSlackAlert(result);
  return result;
}

module.exports = { processEvent };
