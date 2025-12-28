const jwt = require('jsonwebtoken');
const ms = require('ms');
const secret = process.env.JWT_SECRET || 'replace-with-secret';
const accessExpires = process.env.JWT_ACCESS_EXPIRES || '15m';

exports.signAccess = (payload) => {
  return jwt.sign(payload, secret, { expiresIn: accessExpires });
};

exports.verifyAccess = (token) => {
  return jwt.verify(token, secret);
};

exports.calcExpiryDate = (durStr) => {
  // durStr like '7d' or '15m' -> Date
  const milliseconds = ms(durStr);
  return new Date(Date.now() + milliseconds).toISOString();
};
