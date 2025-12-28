const userService = require('../../services/user.service');
const { successResponse, createdResponse, noContentResponse } = require('../../utils/apiResponse');

/**
 * User Controller - HTTP Request Handlers
 * Handles user CRUD operations
 */

// GET /users - Get all users
exports.getAll = async (req, res) => {
  const users = await userService.getAllUsers();
  successResponse(res, {
    message: 'Users retrieved successfully',
    data: users,
  });
};

// GET /users/:id - Get user by ID
exports.getById = async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  successResponse(res, {
    message: 'User retrieved successfully',
    data: user,
  });
};

// POST /users - Create new user
exports.create = async (req, res) => {
  const user = await userService.createUser(req.body);
  createdResponse(res, {
    message: 'User created successfully',
    data: user,
  });
};

// PUT /users/:id - Update user
exports.update = async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);
  successResponse(res, {
    message: 'User updated successfully',
    data: user,
  });
};

// DELETE /users/:id - Delete user
exports.delete = async (req, res) => {
  await userService.deleteUser(req.params.id);
  noContentResponse(res);
};

// POST /users/with-role - Create user with role (Transaction Example)
exports.createWithRole = async (req, res) => {
  const user = await userService.createUserWithRole(req.body);
  createdResponse(res, {
    message: 'User created with role successfully (transaction)',
    data: user,
  });
};
