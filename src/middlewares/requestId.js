const { v4: uuidv4 } = require('uuid');

/**
 * Middleware to generate request ID and extract API version
 * Attaches requestId and apiVersion to the request object
 */
const requestId = (req, res, next) => {
  // Generate unique request ID
  req.requestId = req.headers['x-request-id'] || uuidv4();

  // Extract API version from path (e.g., /api/v1/users -> 'v1')
  const match = req.originalUrl?.match(/\/api\/(v\d+)/);
  req.apiVersion = match ? match[1] : 'v1';

  // Add request ID to response headers for client tracing
  res.setHeader('X-Request-Id', req.requestId);

  next();
};

module.exports = requestId;
