const Joi = require('joi');
const AppError = require('../utils/AppError');
const schema = Joi.object({ name: Joi.string().trim().min(2).max(100).required(), email: Joi.string().email().required(), password: Joi.string().min(8).max(128).required(), role: Joi.string().valid('admin', 'officeStaff', 'supervisor', 'worker').default('worker') });
const loginSchema = Joi.object({ email: Joi.string().email().required(), password: Joi.string().required() });
function validateUser(req, _res, next) { const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true }); if (error) return next(new AppError('Validation failed', 422, error.details.map((d) => d.message))); req.body = value; next(); }
function validateLogin(req, _res, next) { const { error, value } = loginSchema.validate(req.body, { abortEarly: false, stripUnknown: true }); if (error) return next(new AppError('Validation failed', 422, error.details.map((d) => d.message))); req.body = value; next(); }
module.exports = { validateUser, validateLogin };
