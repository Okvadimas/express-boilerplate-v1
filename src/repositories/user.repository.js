const { prisma } = require('../models');

/**
 * User Repository - Data Access Layer
 * Handles all database operations for users
 */

// ============================================
// PRISMA ORM METHODS
// ============================================

exports.findAll = async () => {
  return prisma.user.findMany({ 
    select: { id: true, email: true, name: true, roleId: true, createdAt: true } 
  });
};

exports.findById = async (id) => {
  return prisma.user.findUnique({ 
    where: { id },
    select: { id: true, email: true, name: true, roleId: true, createdAt: true }
  });
};

exports.findByEmail = async (email) => {
  return prisma.user.findUnique({ where: { email } });
};

exports.create = async (data) => {
  return prisma.user.create({
    data,
    select: { id: true, email: true, name: true, roleId: true, createdAt: true }
  });
};

exports.update = async (id, data) => {
  return prisma.user.update({
    where: { id },
    data,
    select: { id: true, email: true, name: true, roleId: true, createdAt: true }
  });
};

exports.delete = async (id) => {
  return prisma.user.delete({ where: { id } });
};

// ============================================
// RAW QUERY EXAMPLES
// For existing databases without migrations
// ============================================

/**
 * Example: Find users with raw SQL query
 * Use when you need complex queries or work with existing databases
 */
exports.findAllRaw = async () => {
  return prisma.$queryRaw`
    SELECT id, email, name, roleId, createdAt 
    FROM User 
    ORDER BY createdAt DESC
  `;
};

/**
 * Example: Find user by ID with raw SQL
 */
exports.findByIdRaw = async (id) => {
  const users = await prisma.$queryRaw`
    SELECT id, email, name, roleId, createdAt 
    FROM User 
    WHERE id = ${id}
  `;
  return users[0] || null;
};

/**
 * Example: Execute raw SQL for complex operations
 * Useful for existing databases with custom schemas
 */
exports.executeRaw = async (sql) => {
  return prisma.$executeRawUnsafe(sql);
};

/**
 * Example: Custom query with joins (raw SQL)
 */
exports.findWithRoleRaw = async (id) => {
  return prisma.$queryRaw`
    SELECT u.id, u.email, u.name, r.name as roleName
    FROM User u
    LEFT JOIN Role r ON u.roleId = r.id
    WHERE u.id = ${id}
  `;
};
