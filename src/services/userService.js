const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const repo = require('../repositories/userRepository');
const config = require('../configure/config');
const AppError = require('../utils/AppError');
const { pagination, paginationMeta } = require('../utils/paginationHelper');
async function listUsers(query) { const p = pagination(query.page, query.limit); const [data, total] = await Promise.all([repo.findAll(p), repo.count()]); return { data, pagination: paginationMeta(p.page, p.limit, total) }; }
async function register(input) { if (await repo.findByEmail(input.email)) throw new AppError('Email already registered', 409); const passwordHash = await bcrypt.hash(input.password, 12); const user = await repo.create({ name: input.name, email: input.email, passwordHash, role: input.role || 'worker' }); return { id: user.id, name: user.name, email: user.email, role: user.role }; }
async function login(email, password) { const user = await repo.findByEmail(email); if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) throw new AppError('Invalid credentials', 401); const accessToken = jwt.sign({ sub: user.id, role: user.role }, config.jwt.accessSecret, { expiresIn: config.jwt.accessExpiresIn }); return { accessToken, user: { id: user.id, name: user.name, email: user.email, role: user.role } }; }
module.exports = { listUsers, register, login };
