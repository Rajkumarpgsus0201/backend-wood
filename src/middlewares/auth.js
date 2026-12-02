const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const config = require('../configure/config');
function requireAuth(req, _res, next) { const token = req.cookies.accessToken || (req.headers.authorization || '').replace(/^Bearer\s+/i, ''); if (!token) return next(new AppError('Authentication required', 401)); try { req.user = jwt.verify(token, config.jwt.accessSecret); return next(); } catch { return next(new AppError('Invalid or expired token', 401)); } }
function requireRoles(...roles) { return (req, _res, next) => roles.includes(req.user?.role) ? next() : next(new AppError('Insufficient permissions', 403)); }
module.exports = { requireAuth, requireRoles };
