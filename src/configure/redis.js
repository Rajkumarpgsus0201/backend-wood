const { createClient } = require('redis');
const config = require('./config');
let client;
async function connectRedis() { client = createClient({ url: config.redisUrl }); client.on('error', (error) => console.error('Redis error:', error.message)); await client.connect(); return client; }
async function disconnectRedis() { if (client?.isOpen) await client.quit(); }
function getRedisClient() { return client; }
module.exports = { connectRedis, disconnectRedis, getRedisClient };
