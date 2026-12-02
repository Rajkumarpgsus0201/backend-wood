const service = require('../services/userService');
const { success } = require('../utils/responseHelper');
const authCookieOptions = require('../utils/authCookieOptions');
const asyncHandler = require('../utils/asyncHandler');
const list = asyncHandler(async (req, res) => success(res, await service.listUsers(req.query)));
const register = asyncHandler(async (req, res) => success(res, await service.register(req.body), 'User created', 201));
const login = asyncHandler(async (req, res) => { const result = await service.login(req.body.email, req.body.password); res.cookie('accessToken', result.accessToken, authCookieOptions(15 * 60 * 1000)); return success(res, { user: result.user }, 'Login successful'); });
module.exports = { list, register, login };
