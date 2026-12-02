const logger = require('../utils/logger');
module.exports = (error, _req, res, _next) => { const statusCode = error.statusCode || 500; logger.error(error.stack || error.message); res.status(statusCode).json({ success: false, message: statusCode === 500 ? 'Internal server error' : error.message, errors: error.errors || [] }); };
