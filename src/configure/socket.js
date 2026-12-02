const { Server } = require('socket.io');
const config = require('./config');
function initializeSocket(httpServer) { return new Server(httpServer, { cors: { origin: config.corsOrigins, credentials: true } }); }
module.exports = { initializeSocket };
