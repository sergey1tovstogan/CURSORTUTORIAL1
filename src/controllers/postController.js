const postService = require('../services/postService');
const logger = require('../utils/logger');

/**
 * Create a new post
 */
const createPost = async (req, res, next) => {
  try {
    const { title, body } = req.validated;
    const userId = req.user.id;

    const post = await postService.createPost(userId, title, body);

    return res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single post by ID
 */
const getPost = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID',
      });
    }

    const post = await postService.getPostById(parseInt(id, 10));

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * List all posts with pagination
 */
const listPosts = async (req, res, next) => {
  try {
    const limit = Math.min(parseInt(req.query.limit || '10', 10), 100);
    const offset = parseInt(req.query.offset || '0', 10);

    if (limit <= 0 || offset < 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid pagination parameters',
      });
    }

    const [posts, total] = await Promise.all([
      postService.listPosts(limit, offset),
      postService.getPostCount(),
    ]);

    return res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        limit,
        offset,
        total,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  getPost,
  listPosts,
};
