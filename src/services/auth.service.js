const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const jwtUtil = require('../utils/jwt');
const { prisma } = require('../models');
const tokenRepo = require('../repositories/token.repository');
const logger = require('../utils/logger');
const appError = require('../utils/appError');
const { resetRequestsCounter, resetSuccessCounter, resetFailureCounter } = require('../utils/metrics');

const ACCESS_EXPIRES = process.env.JWT_ACCESS_EXPIRES || '15m';
const REFRESH_EXPIRES = process.env.JWT_REFRESH_EXPIRES || '7d';

exports.register = async ({ email, password, name }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw appError.conflict('User already exists');
  const hashed = await bcrypt.hash(password, 10);
  // default role: USER (create if not exists)
  let role = await prisma.role.findUnique({ where: { name: 'USER' } });
  if (!role) role = await prisma.role.create({ data: { name: 'USER' } });
  const user = await prisma.user.create({
    data: { email, password: hashed, name, roleId: role.id },
    select: { id: true, email: true, name: true, roleId: true },
  });
  const accessToken = jwtUtil.signAccess({ sub: user.id });
  const refreshTokenValue = uuidv4();
  const expiresAt = jwtUtil.calcExpiryDate(REFRESH_EXPIRES);
  await tokenRepo.create({ token: refreshTokenValue, userId: user.id, expiresAt });
  return { user, tokens: { accessToken, refreshToken: refreshTokenValue } };
};

exports.login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw appError.unauthorized('Invalid credentials');
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw appError.unauthorized('Invalid credentials');
  
  const accessToken = jwtUtil.signAccess({ sub: user.id });
  const refreshTokenValue = uuidv4();
  const expiresAt = jwtUtil.calcExpiryDate(REFRESH_EXPIRES);
  await tokenRepo.create({ token: refreshTokenValue, userId: user.id, expiresAt });
  
  const safeUser = { 
    id: user.id, 
    email: user.email, 
    name: user.name, 
    roleId: user.roleId
  };
  return { user: safeUser, tokens: { accessToken, refreshToken: refreshTokenValue } };
};

exports.refresh = async (refreshToken) => {
  const stored = await tokenRepo.findByToken(refreshToken);
  if (!stored || stored.revoked) throw appError.unauthorized('Invalid refresh token');
  if (new Date(stored.expiresAt) < new Date()) throw appError.unauthorized('Refresh token expired');
  // rotate: revoke old, create new
  await tokenRepo.revoke(stored.id);
  const newToken = uuidv4();
  const expiresAt = jwtUtil.calcExpiryDate(REFRESH_EXPIRES);
  await tokenRepo.create({ token: newToken, userId: stored.userId, expiresAt });
  const accessToken = jwtUtil.signAccess({ sub: stored.userId });
  return { accessToken, refreshToken: newToken };
};

exports.logout = async (refreshToken) => {
  const stored = await tokenRepo.findByToken(refreshToken);
  if (stored) await tokenRepo.revoke(stored.id);
};

exports.resetPassword = async (token, newPassword) => {
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const record = await prisma.passwordResetToken.findUnique({ where: { tokenHash } });
  if (!record || record.used || new Date(record.expiresAt) < new Date()) {
    resetFailureCounter.inc();
    throw appError.badRequest('Invalid or expired token');
  }
  const hashed = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({ where: { id: record.userId }, data: { password: hashed } });
  await prisma.passwordResetToken.update({ where: { id: record.id }, data: { used: true } });
  resetSuccessCounter.inc();
};
