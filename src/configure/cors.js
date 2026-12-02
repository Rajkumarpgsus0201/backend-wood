const cors = require('cors');
const config = require('./config');
module.exports = cors({ origin: (origin, callback) => (!origin || config.corsOrigins.includes('*') || config.corsOrigins.includes(origin)) ? callback(null, true) : callback(new Error('Origin not allowed by CORS')), credentials: true });
