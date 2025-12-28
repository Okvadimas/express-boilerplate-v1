const express           = require('express');
const router            = express.Router();
const userController    = require('../../controllers/v1/user.controller');
const authController    = require('../../controllers/v1/auth.controller');
const authenticate      = require('../../middlewares/authenticate');
const authorize         = require('../../middlewares/authorize');
const { validateBody, validateParams } = require('../../middlewares/validate');
const { 
  createUserSchema, 
  updateUserSchema, 
  idParamSchema,
  registerSchema,
  loginSchema,
  refreshSchema,
  resetPasswordSchema,
  createUserWithRoleSchema
} = require('../../validations/user.validation');

// Mount auth routes
router.use('/auth', authController.router);

// Password reset route
router.post('/auth/reset-password', validateBody(resetPasswordSchema), authController.resetPassword);

// User CRUD routes with validation
router.get('/users', authenticate, authorize('ADMIN'), userController.getAll);
router.get('/users/:id', authenticate, validateParams(idParamSchema), userController.getById);
router.post('/users', authenticate, authorize('ADMIN'), validateBody(createUserSchema), userController.create);
router.put('/users/:id', authenticate, authorize('ADMIN'), validateParams(idParamSchema), validateBody(updateUserSchema), userController.update);
router.delete('/users/:id', authenticate, authorize('ADMIN'), validateParams(idParamSchema), userController.delete);

// Transaction example: Create user with role (uses User + Role tables in transaction)
router.post('/users/with-role', authenticate, authorize('ADMIN'), validateBody(createUserWithRoleSchema), userController.createWithRole);

module.exports = router;
