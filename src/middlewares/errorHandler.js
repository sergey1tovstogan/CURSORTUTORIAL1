const logger = require('../utils/logger');

/**
 * Centralized error handler middleware
 */
const errorHandler = (err, req, res, _next) => {
  logger.error('Request error', {
    message: err.message,
    path: req.path,
    method: req.method,
    stack: err.stack,
  });

  // Default error response
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.details ? err.details.map((d) => d.message).join(', ') : message;
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
  } else if (err.name === 'NotFoundError') {
    statusCode = 404;
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

/**
 * Async error wrapper to catch promise rejections
 */
const asyncHandler = (fn) => (req, res, next) => {
  return Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * 404 Not Found middleware
 */
const notFoundHandler = (req, res) => {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.path}`,
  });
};

module.exports = {
  errorHandler,
  asyncHandler,
  notFoundHandler,
};
