const { prisma } = require('../models');

exports.create = async ({ token, userId, expiresAt }) => {
  return prisma.refreshToken.create({ data: { token, userId, expiresAt } });
};

exports.findByToken = async (token) => {
  return prisma.refreshToken.findUnique({ where: { token } });
};

exports.revoke = async (id) => {
  return prisma.refreshToken.update({ where: { id }, data: { revoked: true } });
};
