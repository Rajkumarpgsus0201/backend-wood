const config = require('../configure/config');
function authCookieOptions(maxAge) { return { httpOnly: true, secure: config.cookie.secure, sameSite: 'lax', domain: config.cookie.domain, maxAge, path: '/' }; }
module.exports = authCookieOptions;
