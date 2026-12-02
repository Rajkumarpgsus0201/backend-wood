const router = require('express').Router();
const controller = require('../controllers/userController');
const { validateUser, validateLogin } = require('../validators/userValidator');
const { requireAuth, requireRoles } = require('../middlewares/auth');
/** @swagger
 * /users:
 *   get: { summary: List users, security: [{ bearerAuth: [] }], responses: { 200: { description: OK } } }
 *   post: { summary: Register a user, requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/UserInput' } } } }, responses: { 201: { description: Created } } }
 */
router.get('/', requireAuth, requireRoles('admin'), controller.list);
router.post('/', validateUser, controller.register);
router.post('/login', validateLogin, controller.login);
module.exports = router;
