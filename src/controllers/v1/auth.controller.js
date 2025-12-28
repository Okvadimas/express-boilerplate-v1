const express = require('express');
const router = express.Router();
const authService = require('../../services/auth.service');
const { successResponse, createdResponse, noContentResponse } = require('../../utils/apiResponse');
const { validateBody } = require('../../middlewares/validate');
const { registerSchema, loginSchema, refreshSchema } = require('../../validations/user.validation');

// Route handlers
const register = async (req, res) => {
  const { user, tokens } = await authService.register(req.body);
  createdResponse(res, {
    message: 'User registered successfully',
    data: { user, tokens },
  });
};

const login = async (req, res) => {
  const { user, tokens } = await authService.login(req.body);
  successResponse(res, {
    message: 'Login successful',
    data: { user, tokens },
  });
};

const refresh = async (req, res) => {
  const { refreshToken } = req.body;
  const tokens = await authService.refresh(refreshToken);
  successResponse(res, {
    message: 'Tokens refreshed successfully',
    data: { tokens },
  });
};

const logout = async (req, res) => {
  const { refreshToken } = req.body;
  await authService.logout(refreshToken);
  noContentResponse(res);
};

const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  await authService.resetPassword(token, newPassword);
  successResponse(res, {
    message: 'Password updated successfully',
    data: null,
  });
};

// Routes with validation
router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.post('/refresh', validateBody(refreshSchema), refresh);
router.post('/logout', validateBody(refreshSchema), logout);

// Export both the router and individual handlers
module.exports = {
  router,
  register,
  login,
  refresh,
  logout,
  resetPassword
};
