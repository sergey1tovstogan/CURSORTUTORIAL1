const Joi = require('joi');

/**
 * Create post validation schema
 */
const createPostSchema = Joi.object({
  title: Joi.string().min(1).max(255).required().messages({
    'string.empty': 'Title is required',
    'string.max': 'Title must not exceed 255 characters',
  }),
  body: Joi.string().min(1).max(5000).required().messages({
    'string.empty': 'Body is required',
    'string.max': 'Body must not exceed 5000 characters',
  }),
});

/**
 * Validation middleware factory
 */
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const messages = error.details.map((detail) => detail.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: messages,
    });
  }

  req.validated = value;
  next();
};

/**
 * Middleware for validating create post requests
 */
const validateCreatePost = validate(createPostSchema);

module.exports = {
  validateCreatePost,
  validate,
};
