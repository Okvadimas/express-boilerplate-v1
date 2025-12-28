const { prisma } = require('../models');
const { unauthorizedResponse, forbiddenResponse } = require('../utils/apiResponse');

module.exports = (roleName) => {
  return async (req, res, next) => {
    if (!req.user) {
      return unauthorizedResponse(res, 'Unauthorized');
    }
    const role = await prisma.role.findUnique({ where: { id: req.user.roleId } });
    if (!role || role.name !== roleName) {
      return forbiddenResponse(res, 'Insufficient permissions');
    }
    next();
  };
};
