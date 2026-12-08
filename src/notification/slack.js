require('dotenv').config();

async function sendSlackAlert(event) {
  const url = process.env.SLACK_WEBHOOK_URL;

  if (!url) {
    console.log('Slack link is missing. Check your .env file.');
    return false;
  }

  const time = new Date().toLocaleTimeString();
  const message = `Card ${event.cardId} entered ${event.room} at ${time}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message }),
      signal: AbortSignal.timeout(20000),
    });

    const answer = await response.text();
    console.log('Slack answered:', response.status, answer.slice(0, 60));
    return response.ok;
  } catch (error) {
    console.log('Could not reach Slack:', error.message);
    return false;
  }
}

module.exports = { sendSlackAlert };
