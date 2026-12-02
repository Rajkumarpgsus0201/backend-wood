const http = require('http');
const app = require('./app');
const config = require('./configure/config');
const { connectDB, disconnectDB } = require('./configure/connectDB');
const { connectRedis, disconnectRedis } = require('./configure/redis');
const { initializeSocket } = require('./configure/socket');
const logger = require('./utils/logger');
async function start() { await connectDB(); await connectRedis(); const server = http.createServer(app); initializeSocket(server); server.listen(config.port, () => logger.info(`Server listening on port ${config.port}`)); const shutdown = async (signal) => { logger.info(`${signal}: shutting down`); server.close(async () => { await disconnectRedis(); await disconnectDB(); process.exit(0); }); }; process.once('SIGINT', () => shutdown('SIGINT')); process.once('SIGTERM', () => shutdown('SIGTERM')); return server; }
if (require.main === module) start().catch((error) => { logger.error(error); process.exit(1); });
module.exports = { start };
