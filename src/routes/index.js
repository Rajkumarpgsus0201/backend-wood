const router = require('express').Router();
router.use('/health', require('./healthRoutes'));
router.use('/users', require('./userRoutes'));
module.exports = router;
