const bcrypt = require('bcryptjs');
const userRepo = require('../repositories/user.repository');
const { prisma } = require('../models');
const appError = require('../utils/appError');

/**
 * User Service - Business Logic Layer
 * Handles user-related business operations
 */

exports.getAllUsers = async () => {
  return userRepo.findAll();
};

exports.getUserById = async (id) => {
  const user = await userRepo.findById(id);
  if (!user) {
    throw appError.notFound('User not found');
  }
  return user;
};

exports.createUser = async ({ email, password, name, roleId }) => {
  // Check if user already exists
  const existing = await userRepo.findByEmail(email);
  if (existing) {
    throw appError.conflict('User already exists');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Get default role if not provided
  let finalRoleId = roleId;
  if (!finalRoleId) {
    let role = await prisma.role.findUnique({ where: { name: 'USER' } });
    if (!role) {
      role = await prisma.role.create({ data: { name: 'USER' } });
    }
    finalRoleId = role.id;
  }

  return userRepo.create({
    email,
    password: hashedPassword,
    name,
    roleId: finalRoleId
  });
};

exports.updateUser = async (id, { name, email }) => {
  // Verify user exists
  const user = await userRepo.findById(id);
  if (!user) {
    throw appError.notFound('User not found');
  }

  // Check email uniqueness if changing email
  if (email && email !== user.email) {
    const existingEmail = await userRepo.findByEmail(email);
    if (existingEmail) {
      throw appError.conflict('Email already in use');
    }
  }

  return userRepo.update(id, { name, email });
};

exports.deleteUser = async (id) => {
  // Verify user exists
  const user = await userRepo.findById(id);
  if (!user) {
    throw appError.notFound('User not found');
  }

  await userRepo.delete(id);
  return { message: 'User deleted successfully' };
};

/**
 * Create user with role using database transaction
 * Demonstrates atomic operations across User and Role tables
 * @param {Object} data - User data with role info
 * @returns {Object} Created user with role
 */
exports.createUserWithRole = async ({ email, password, name, role: roleData }) => {
  // Use Prisma transaction to ensure atomicity
  return prisma.$transaction(async (tx) => {
    // Step 1: Check if user already exists
    const existingUser = await tx.user.findUnique({ where: { email } });
    if (existingUser) {
      throw appError.conflict('User already exists');
    }

    // Step 2: Find or create role
    let role = await tx.role.findUnique({ where: { name: roleData.name } });
    
    if (!role) {
      if (roleData.createIfNotExists) {
        // Create new role within the same transaction
        role = await tx.role.create({
          data: { name: roleData.name }
        });
      } else {
        throw appError.notFound(`Role '${roleData.name}' does not exist`);
      }
    }

    // Step 3: Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Step 4: Create user with role (within same transaction)
    const user = await tx.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        roleId: role.id
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        role: {
          select: { id: true, name: true }
        }
      }
    });

    return user;
  }, {
    // Transaction options
    maxWait: 5000, // Max time to wait for transaction slot (ms)
    timeout: 10000 // Max time for transaction to complete (ms)
  });
};
