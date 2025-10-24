const config = require('../config/env');

const levels = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

const levelNames = {
  0: 'ERROR',
  1: 'WARN',
  2: 'INFO',
  3: 'DEBUG',
};

const currentLevel = levels[config.LOG_LEVEL] || levels.info;

/**
 * Format log message with timestamp and level
 */
const formatMessage = (level, message, data = null) => {
  const timestamp = new Date().toISOString();
  const levelName = levelNames[level];
  const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
  return `[${timestamp}] [${levelName}] ${message}${dataStr}`;
};

/**
 * Log error message
 */
const error = (message, data) => {
  if (levels.error <= currentLevel) {
    console.error(formatMessage(levels.error, message, data));
  }
};

/**
 * Log warning message
 */
const warn = (message, data) => {
  if (levels.warn <= currentLevel) {
    console.warn(formatMessage(levels.warn, message, data));
  }
};

/**
 * Log info message
 */
const info = (message, data) => {
  if (levels.info <= currentLevel) {
    console.log(formatMessage(levels.info, message, data));
  }
};

/**
 * Log debug message
 */
const debug = (message, data) => {
  if (levels.debug <= currentLevel) {
    console.log(formatMessage(levels.debug, message, data));
  }
};

module.exports = {
  error,
  warn,
  info,
  debug,
};
