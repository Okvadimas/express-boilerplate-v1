const { validationErrorResponse } = require('../utils/apiResponse');

/**
 * Validation Middleware
 * Validates request body, params, and query using Zod schemas
 */

/**
 * Validate request body against a Zod schema
 * @param {import('zod').ZodSchema} schema - Zod validation schema
 */
exports.validateBody = (schema) => {
  return async (req, res, next) => {
    try {
      const validated = await schema.parseAsync(req.body);
      req.body = validated; // Replace with sanitized data
      next();
    } catch (error) {
      if (error.errors) {
        return validationErrorResponse(res, 'Validation failed', 
          error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        );
      }
      next(error);
    }
  };
};

/**
 * Validate request params against a Zod schema
 * @param {import('zod').ZodSchema} schema - Zod validation schema
 */
exports.validateParams = (schema) => {
  return async (req, res, next) => {
    try {
      const validated = await schema.parseAsync(req.params);
      req.params = validated;
      next();
    } catch (error) {
      if (error.errors) {
        return validationErrorResponse(res, 'Validation failed', 
          error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        );
      }
      next(error);
    }
  };
};

/**
 * Validate request query against a Zod schema
 * @param {import('zod').ZodSchema} schema - Zod validation schema
 */
exports.validateQuery = (schema) => {
  return async (req, res, next) => {
    try {
      const validated = await schema.parseAsync(req.query);
      req.query = validated;
      next();
    } catch (error) {
      if (error.errors) {
        return validationErrorResponse(res, 'Validation failed', 
          error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        );
      }
      next(error);
    }
  };
};
