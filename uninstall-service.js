const Service = require('node-windows').Service;
const path = require('path');

const svc = new Service({
  name: 'RoomEventAlerts',
  script: path.join(__dirname, 'src', 'service.js'),
});

svc.on('uninstall', () => console.log('Service removed.'));
svc.uninstall();
