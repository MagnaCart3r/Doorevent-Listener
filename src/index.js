const { processEvent } = require('./processing/engine');

console.log(processEvent({ cardId: 'card-2002', readerId: 'reader-5' }));
