const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
if (process.env.NODE_ENV) dotenv.config({ path: path.resolve(process.cwd(), `.env.${process.env.NODE_ENV}`), override: true });

const required = ['MONGO_URI', 'REDIS_URL', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length && process.env.NODE_ENV !== 'test') throw new Error(`Missing environment variables: ${missing.join(', ')}`);

module.exports = {
  env: process.env.NODE_ENV || 'development', port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGO_URI, redisUrl: process.env.REDIS_URL,
  jwt: { accessSecret: process.env.JWT_ACCESS_SECRET, refreshSecret: process.env.JWT_REFRESH_SECRET, accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m', refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' },
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000').split(',').map((v) => v.trim()),
  jsonBodyLimit: process.env.JSON_BODY_LIMIT || '1mb', rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 900000), rateLimitMax: Number(process.env.RATE_LIMIT_MAX || 100),
  cookie: { secure: process.env.COOKIE_SECURE === 'true', domain: process.env.COOKIE_DOMAIN || undefined }
};
