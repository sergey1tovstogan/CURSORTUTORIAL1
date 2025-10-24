const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const config = require('./config/env');
const { initializeDatabase } = require('./config/database');
const logger = require('./utils/logger');

// Import routes
const healthRouter = require('./routes/health');
const postsRouter = require('./routes/posts');

// Import middleware
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');

const app = express();

// Middleware: Security Headers
app.use(helmet());

// Middleware: CORS
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true,
}));

// Middleware: Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ limit: '10kb', extended: true }));

// Middleware: Rate limiting
const limiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS,
  max: config.RATE_LIMIT_MAX_REQUESTS,
  message: 'Too many requests, please try again later',
});
app.use(limiter);

// Middleware: Request logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`${req.method} ${req.path}`, {
      statusCode: res.statusCode,
      duration: `${duration}ms`,
    });
  });
  next();
});

// Serve static files
app.use(express.static('public'));

// Routes
app.use('/health', healthRouter);
app.use('/api/posts', postsRouter);

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Initialize database and start server
const PORT = config.PORT;

const startServer = async () => {
  try {
    // Initialize database connection
    await initializeDatabase();
    logger.info('Database connection established');

    // Start listening
    app.listen(PORT, () => {
      logger.info(`Server started on port ${PORT}`, {
        environment: config.NODE_ENV,
      });
    });
  } catch (error) {
    logger.error('Failed to start server', {
      error: error.message,
    });
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
  logger.info('Received SIGINT, shutting down gracefully');
  const { closeDatabase } = require('./config/database');
  await closeDatabase();
  process.exit(0);
});

startServer();

module.exports = app;
