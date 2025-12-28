const { z } = require('zod');

/**
 * User Validation Schemas
 * Using Zod for input validation and sanitization
 */

// Common field schemas
const emailSchema = z.string()
  .email('Invalid email format')
  .max(255, 'Email must be less than 255 characters')
  .transform(val => val.toLowerCase().trim());

const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters')
  .max(100, 'Password must be less than 100 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

const nameSchema = z.string()
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name must be less than 100 characters')
  .transform(val => val.trim())
  .optional();

const idSchema = z.string()
  .min(1, 'ID is required');

// Create user schema
exports.createUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: nameSchema,
  roleId: z.string().optional()
});

// Update user schema
exports.updateUserSchema = z.object({
  email: emailSchema.optional(),
  name: nameSchema
}).refine(data => data.email || data.name, {
  message: 'At least one field (email or name) must be provided'
});

// ID parameter schema
exports.idParamSchema = z.object({
  id: idSchema
});

// Auth schemas
exports.registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: nameSchema
});

exports.loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required')
});

exports.refreshSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required')
});

exports.resetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  newPassword: passwordSchema
});

// Transaction example: Create user with role
exports.createUserWithRoleSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: nameSchema,
  role: z.object({
    name: z.string()
      .min(2, 'Role name must be at least 2 characters')
      .max(50, 'Role name must be less than 50 characters')
      .transform(val => val.toUpperCase().trim()),
    createIfNotExists: z.boolean().default(true)
  })
});
