const bcrypt = require('bcryptjs');
const { getDatabase } = require('../config/database');
const { generateToken } = require('../middlewares/auth');
const config = require('../config/env');
const logger = require('../utils/logger');

/**
 * Hash password with bcrypt
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
const hashPassword = async (password) => {
  return bcrypt.hash(password, config.BCRYPT_ROUNDS);
};

/**
 * Compare password with hash
 * @param {string} password - Plain text password
 * @param {string} hash - Password hash
 * @returns {Promise<boolean>} True if password matches
 */
const comparePassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};

/**
 * Create a new user
 * @param {string} email - User email
 * @param {string} password - Plain text password
 * @returns {Promise<Object>} User object with id and email
 */
const createUser = async (email, password) => {
  try {
    const db = getDatabase();

    // Check if user already exists
    const existingUser = await db('users').where('email', email).first();
    if (existingUser) {
      const error = new Error('User with this email already exists');
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await hashPassword(password);

    const [user] = await db('users')
      .insert({
        email,
        password_hash: passwordHash,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning(['id', 'email', 'created_at']);

    logger.info('User created successfully', { userId: user.id, email });
    return user;
  } catch (error) {
    logger.error('Error creating user', { error: error.message });
    throw error;
  }
};

/**
 * Authenticate user and return JWT token
 * @param {string} email - User email
 * @param {string} password - Plain text password
 * @returns {Promise<Object>} User object and JWT token
 */
const authenticate = async (email, password) => {
  try {
    const db = getDatabase();

    const user = await db('users').where('email', email).first();
    if (!user) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const isPasswordValid = await comparePassword(password, user.password_hash);
    if (!isPasswordValid) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    logger.info('User authenticated successfully', { userId: user.id });
    return {
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
      },
      token,
    };
  } catch (error) {
    logger.error('Authentication error', { error: error.message });
    throw error;
  }
};

/**
 * Get user by ID
 * @param {number} userId - User ID
 * @returns {Promise<Object|null>} User object or null if not found
 */
const getUserById = async (userId) => {
  try {
    const db = getDatabase();

    const user = await db('users').select('id', 'email', 'created_at').where('id', userId).first();
    return user || null;
  } catch (error) {
    logger.error('Error fetching user', { error: error.message });
    throw error;
  }
};

module.exports = {
  createUser,
  authenticate,
  getUserById,
  hashPassword,
  comparePassword,
};
