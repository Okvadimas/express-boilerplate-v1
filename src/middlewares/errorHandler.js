const logger = require('../utils/logger');
const { errorResponse } = require('../utils/apiResponse');

/**
 * Global error handler middleware
 * Converts all errors to standardized API response format
 */
module.exports = (err, req, res, next) => {
  // Log the error
  logger.error(err.message || err);

  // Determine status code (support err.status or err.statusCode)
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';
  const errors = err.errors || null;

  // Use standardized error response
  errorResponse(res, {
    statusCode,
    message,
    errors,
  });
};
