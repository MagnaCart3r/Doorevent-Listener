const Service = require('node-windows').Service;
const path = require('path');

const svc = new Service({
  name: 'RoomEventAlerts',
  description: 'Watches the door lock software and sends Slack alerts.',
  script: path.join(__dirname, 'src', 'service.js'),
});

svc.on('install', () => {
  svc.start();
  console.log('Service installed and started.');
});
svc.on('alreadyinstalled', () => console.log('Already installed.'));
svc.install();
