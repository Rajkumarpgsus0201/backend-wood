const User = require('../models/User');
async function findAll({ skip, limit }) { return User.find({}).select('-passwordHash').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(); }
async function count() { return User.countDocuments({}); }
async function findByEmail(email) { return User.findOne({ email }).select('+passwordHash'); }
async function create(data) { return User.create(data); }
module.exports = { findAll, count, findByEmail, create };
