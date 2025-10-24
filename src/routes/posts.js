const express = require('express');
const postController = require('../controllers/postController');
const { verifyToken } = require('../middlewares/auth');
const { validateCreatePost } = require('../middlewares/validator');
const { asyncHandler } = require('../middlewares/errorHandler');

const router = express.Router();

/**
 * POST /api/posts
 * Create a new post (requires authentication)
 */
router.post('/', verifyToken, validateCreatePost, asyncHandler(postController.createPost));

/**
 * GET /api/posts
 * List all posts with pagination
 */
router.get('/', asyncHandler(postController.listPosts));

/**
 * GET /api/posts/:id
 * Get a single post by ID
 */
router.get('/:id', asyncHandler(postController.getPost));

module.exports = router;
