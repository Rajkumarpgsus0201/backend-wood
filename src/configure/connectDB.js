const mongoose = require('mongoose');
const config = require('./config');

async function connectDB() { return mongoose.connect(config.mongoUri); }
async function disconnectDB() { return mongoose.disconnect(); }
module.exports = { connectDB, disconnectDB };
