const httpStatus = require('http-status');
const { v4: uuidv4 } = require('uuid');

/**
 * Extract API version from request path
 * @param {Object} req - Express request object
 * @returns {string} API version (e.g., 'v1', 'v2') or 'v1' as default
 */
const getApiVersion = (req) => {
  if (req.apiVersion) return req.apiVersion;
  const match = req.originalUrl?.match(/\/api\/(v\d+)/);
  return match ? match[1] : 'v1';
};

/**
 * Get request ID from request object or generate new one
 */
const getRequestId = (req) => {
  return req.requestId || uuidv4();
};

/**
 * Build meta object for response
 */
const buildMeta = (req, options = {}) => {
  const meta = {
    timestamp: new Date().toISOString(),
    requestId: getRequestId(req),
    version: getApiVersion(req),
  };

  if (options.pagination) {
    meta.pagination = options.pagination;
  }

  return meta;
};

/**
 * Send success response
 */
const successResponse = (res, options = {}) => {
  const {
    data = null,
    message = 'Success',
    statusCode = httpStatus.OK,
    pagination = null,
  } = options;

  const req = res.req;
  const metaOptions = pagination ? { pagination } : {};

  res.status(statusCode).json({
    success: true,
    statusCode,
    message,
    data,
    meta: buildMeta(req, metaOptions),
  });
};

/**
 * Send error response
 */
const errorResponse = (res, options = {}) => {
  const {
    message = 'Internal Server Error',
    statusCode = httpStatus.INTERNAL_SERVER_ERROR,
    errors = null,
  } = options;

  const req = res.req;
  const response = {
    success: false,
    statusCode,
    message,
    meta: buildMeta(req),
  };

  if (errors && errors.length > 0) {
    response.errors = errors;
  }

  res.status(statusCode).json(response);
};

/**
 * Send created response (201)
 */
const createdResponse = (res, options = {}) => {
  successResponse(res, {
    ...options,
    statusCode: httpStatus.CREATED,
    message: options.message || 'Created successfully',
  });
};

/**
 * Send no content response (204)
 */
const noContentResponse = (res) => {
  res.status(httpStatus.NO_CONTENT).send();
};

/**
 * Send not found response (404)
 */
const notFoundResponse = (res, message = 'Resource not found') => {
  errorResponse(res, { message, statusCode: httpStatus.NOT_FOUND });
};

/**
 * Send validation error response (400)
 */
const validationErrorResponse = (res, message = 'Validation Error', errors = null) => {
  errorResponse(res, { message, statusCode: httpStatus.BAD_REQUEST, errors });
};

/**
 * Send unauthorized response (401)
 */
const unauthorizedResponse = (res, message = 'Unauthorized') => {
  errorResponse(res, { message, statusCode: httpStatus.UNAUTHORIZED });
};

/**
 * Send forbidden response (403)
 */
const forbiddenResponse = (res, message = 'Forbidden') => {
  errorResponse(res, { message, statusCode: httpStatus.FORBIDDEN });
};

/**
 * Send paginated response
 */
const paginatedResponse = (res, options = {}) => {
  const { data = [], message = 'Data retrieved successfully', page = 1, limit = 10, total = 0 } = options;

  successResponse(res, {
    data,
    message,
    pagination: {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
};

module.exports = {
  successResponse,
  errorResponse,
  createdResponse,
  noContentResponse,
  notFoundResponse,
  validationErrorResponse,
  unauthorizedResponse,
  forbiddenResponse,
  paginatedResponse,
  buildMeta,
  getApiVersion,
  getRequestId,
};
