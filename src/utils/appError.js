/**
 * Custom Application Error
 * Extends Error with HTTP status code for proper error handling
 */
class appError extends Error {
  /**
   * @param {string} message - Error message
   * @param {number} statusCode - HTTP status code (default: 500)
   */
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.status = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

// Common error factory methods
appError.badRequest = (message = 'Bad Request') => new appError(message, 400);
appError.unauthorized = (message = 'Unauthorized') => new appError(message, 401);
appError.forbidden = (message = 'Forbidden') => new appError(message, 403);
appError.notFound = (message = 'Not Found') => new appError(message, 404);
appError.conflict = (message = 'Conflict') => new appError(message, 409);
appError.internal = (message = 'Internal Server Error') => new appError(message, 500);

module.exports = appError;
