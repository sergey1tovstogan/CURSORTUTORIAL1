const { getDatabase } = require('../config/database');
const logger = require('../utils/logger');

/**
 * Create a new post
 * @param {number} userId - User ID
 * @param {string} title - Post title
 * @param {string} body - Post body
 * @returns {Promise<Object>} Created post with id and timestamps
 */
const createPost = async (userId, title, body) => {
  try {
    const db = getDatabase();

    const [post] = await db('posts')
      .insert({
        user_id: userId,
        title,
        body,
        published_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning('*');

    logger.info('Post created successfully', { postId: post.id, userId });
    return post;
  } catch (error) {
    logger.error('Error creating post', { error: error.message });
    throw error;
  }
};

/**
 * Get post by ID with user information
 * @param {number} postId - Post ID
 * @returns {Promise<Object|null>} Post with user details or null if not found
 */
const getPostById = async (postId) => {
  try {
    const db = getDatabase();

    const post = await db('posts')
      .select(
        'posts.id',
        'posts.title',
        'posts.body',
        'posts.published_at',
        'posts.created_at',
        'posts.updated_at',
        'posts.user_id',
        'users.email',
      )
      .leftJoin('users', 'posts.user_id', 'users.id')
      .where('posts.id', postId)
      .first();

    return post || null;
  } catch (error) {
    logger.error('Error fetching post', { error: error.message });
    throw error;
  }
};

/**
 * List posts with pagination
 * @param {number} limit - Number of posts to return
 * @param {number} offset - Number of posts to skip
 * @returns {Promise<Array>} Array of posts with user information
 */
const listPosts = async (limit = 10, offset = 0) => {
  try {
    const db = getDatabase();

    const posts = await db('posts')
      .select(
        'posts.id',
        'posts.title',
        'posts.body',
        'posts.published_at',
        'posts.created_at',
        'posts.updated_at',
        'posts.user_id',
        'users.email',
      )
      .leftJoin('users', 'posts.user_id', 'users.id')
      .orderBy('posts.created_at', 'desc')
      .limit(limit)
      .offset(offset);

    return posts;
  } catch (error) {
    logger.error('Error listing posts', { error: error.message });
    throw error;
  }
};

/**
 * Get total post count
 * @returns {Promise<number>} Total number of posts
 */
const getPostCount = async () => {
  try {
    const db = getDatabase();

    const result = await db('posts').count('* as count').first();
    return result.count || 0;
  } catch (error) {
    logger.error('Error getting post count', { error: error.message });
    throw error;
  }
};

module.exports = {
  createPost,
  getPostById,
  listPosts,
  getPostCount,
};
