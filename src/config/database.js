const knex = require('knex');
const config = require('./env');

let connection = null;

/**
 * Initialize database connection
 * @returns {Object} Knex database connection
 */
const initializeDatabase = () => {
  if (connection) return connection;

  connection = knex({
    client: 'pg',
    connection: config.DATABASE_URL || {
      host: config.POSTGRES_HOST,
      port: config.POSTGRES_PORT,
      user: config.POSTGRES_USER,
      password: config.POSTGRES_PASSWORD,
      database: config.POSTGRES_DB,
    },
    pool: {
      min: 2,
      max: 10,
      acquireTimeoutMillis: 30000,
      idleTimeoutMillis: 30000,
    },
  });

  return connection;
};

/**
 * Get database connection
 * @returns {Object} Knex database connection
 */
const getDatabase = () => {
  if (!connection) {
    return initializeDatabase();
  }
  return connection;
};

/**
 * Close database connection
 */
const closeDatabase = async () => {
  if (connection) {
    await connection.destroy();
    connection = null;
  }
};

module.exports = {
  initializeDatabase,
  getDatabase,
  closeDatabase,
};
