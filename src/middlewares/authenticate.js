const jwtUtil = require('../utils/jwt');
const { prisma } = require('../models');
const { unauthorizedResponse } = require('../utils/apiResponse');

module.exports = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
      return unauthorizedResponse(res, 'No token provided');
    }
    const token = auth.split(' ')[1];
    const payload = jwtUtil.verifyAccess(token);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) {
      return unauthorizedResponse(res, 'User not found');
    }
    req.user = { id: user.id, roleId: user.roleId };
    next();
  } catch (err) {
    return unauthorizedResponse(res, 'Invalid token');
  }
};
