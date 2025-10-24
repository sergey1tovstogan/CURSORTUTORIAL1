const request = require('supertest');
const app = require('../src/app');
const { generateToken } = require('../src/middlewares/auth');

// Mock database
jest.mock('../src/config/database', () => ({
  initializeDatabase: jest.fn().mockResolvedValue(undefined),
  getDatabase: jest.fn(() => ({
    insert: jest.fn().mockReturnThis(),
    returning: jest.fn().mockResolvedValue([
      {
        id: 1,
        user_id: 1,
        title: 'Test Post',
        body: 'This is a test post',
        published_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]),
    select: jest.fn().mockReturnThis(),
    leftJoin: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    first: jest.fn().mockResolvedValue(null),
    orderBy: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    offset: jest.fn().mockResolvedValue([]),
    count: jest.fn().mockReturnThis(),
  })),
  closeDatabase: jest.fn().mockResolvedValue(undefined),
}));

describe('POST /api/posts', () => {
  let validToken;

  beforeAll(() => {
    validToken = generateToken({
      id: 1,
      email: 'test@example.com',
    });
  });

  describe('Create Post - Success Cases', () => {
    test('should create a post with valid data and token', async () => {
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          title: 'Test Post',
          body: 'This is a test post content',
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message', 'Post created successfully');
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data).toHaveProperty('user_id', 1);
      expect(response.body.data).toHaveProperty('title', 'Test Post');
      expect(response.body.data).toHaveProperty('body', 'This is a test post content');
    });

    test('should return post with correct timestamps', async () => {
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          title: 'Test Post',
          body: 'Test content',
        });

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty('created_at');
      expect(response.body.data).toHaveProperty('updated_at');
    });
  });

  describe('Create Post - Authentication Failures', () => {
    test('should fail without Authorization header', async () => {
      const response = await request(app)
        .post('/api/posts')
        .send({
          title: 'Test Post',
          body: 'Test content',
        });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('Missing authorization header');
    });

    test('should fail with invalid token format', async () => {
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', 'InvalidFormat token123')
        .send({
          title: 'Test Post',
          body: 'Test content',
        });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('success', false);
    });

    test('should fail with expired or invalid token', async () => {
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', 'Bearer invalid.token.here')
        .send({
          title: 'Test Post',
          body: 'Test content',
        });

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('Create Post - Validation Failures', () => {
    test('should fail with missing title', async () => {
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          body: 'Test content without title',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('Validation failed');
      expect(response.body.errors).toBeDefined();
    });

    test('should fail with missing body', async () => {
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          title: 'Test Title',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body.errors).toBeDefined();
    });

    test('should fail with empty title', async () => {
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          title: '',
          body: 'Test content',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
    });

    test('should fail with title exceeding max length', async () => {
      const longTitle = 'a'.repeat(300);
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          title: longTitle,
          body: 'Test content',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
    });

    test('should fail with body exceeding max length', async () => {
      const longBody = 'a'.repeat(6000);
      const response = await request(app)
        .post('/api/posts')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          title: 'Test Title',
          body: longBody,
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('GET /api/posts', () => {
    test('should list posts without authentication', async () => {
      const response = await request(app)
        .get('/api/posts');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.pagination).toHaveProperty('limit');
      expect(response.body.pagination).toHaveProperty('offset');
      expect(response.body.pagination).toHaveProperty('total');
      expect(response.body.pagination).toHaveProperty('hasMore');
    });
  });

  describe('GET /health', () => {
    test('should return health status', async () => {
      const response = await request(app)
        .get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
    });
  });
});
