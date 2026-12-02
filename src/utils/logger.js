const levels = { error: 0, warn: 1, info: 2, debug: 3 };
const configured = levels[process.env.LOG_LEVEL || 'info'];
function log(level, ...args) { if (levels[level] <= configured) console[level === 'debug' ? 'log' : level](`[${new Date().toISOString()}] ${level.toUpperCase()}`, ...args); }
module.exports = { error: (...a) => log('error', ...a), warn: (...a) => log('warn', ...a), info: (...a) => log('info', ...a), debug: (...a) => log('debug', ...a) };
