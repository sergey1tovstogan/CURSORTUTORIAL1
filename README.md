# Program23102025 - Full-Stack Web Application

A production-ready, full-stack web application built to test Rules and Cursor AI. Demonstrates best practices for Node.js, Express, PostgreSQL, and cloud deployment.

## 🎯 Features

- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Post Management**: Create, list, and fetch posts with pagination
- **RESTful API**: Clean, well-documented API endpoints
- **Input Validation**: Comprehensive input validation using Joi
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Logging**: Structured logging with different log levels
- **Security**: Rate limiting, helmet headers, CORS, SQL injection protection
- **Testing**: Comprehensive unit tests with Jest and Supertest
- **Docker**: Production-grade Docker setup with multi-stage builds
- **CI/CD**: GitHub Actions workflow for automated testing and building
- **Documentation**: OpenAPI 3.0 specification and full API docs

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Node.js 20, Express 4 |
| **Database** | PostgreSQL 15 |
| **ORM/Query Builder** | Knex.js |
| **Authentication** | JWT (jsonwebtoken) |
| **Validation** | Joi |
| **Testing** | Jest, Supertest |
| **Containerization** | Docker, Docker Compose |
| **CI/CD** | GitHub Actions |
| **Frontend** | Vanilla HTML5/CSS3/ES6 JavaScript |

## 📋 Prerequisites

- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 15 (if running locally without Docker)
- npm 10+

## 🚀 Quick Start

### 1. Clone and Setup

```bash
# Clone repository
git clone <repository-url>
cd program23102025

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

### 2. Run with Docker (Recommended)

```bash
# Build and start all services
docker compose up -d

# Run database migrations
docker compose run --rm -e NODE_ENV=development migrate

# Check service status
docker compose ps

# View logs
docker compose logs -f app
```

The application will be available at `http://localhost:3000`

### 3. Run Locally (Development)

```bash
# Start PostgreSQL (using Docker)
docker run -d \
  --name postgres-dev \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=program23102025 \
  -p 5432:5432 \
  postgres:15-alpine

# Update .env with local database credentials
# Then run migrations
npm run migrate:latest

# Start development server
npm run dev
```

Server runs on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

### Endpoints

#### Health Check
```
GET /health
```

Returns server health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-10-23T10:30:00.000Z",
  "uptime": 120.5
}
```

#### Create Post
```
POST /api/posts
```

Create a new post (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "My First Post",
  "body": "This is the content of my post"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "id": 1,
    "user_id": 1,
    "title": "My First Post",
    "body": "This is the content of my post",
    "published_at": "2024-10-23T10:30:00.000Z",
    "created_at": "2024-10-23T10:30:00.000Z",
    "updated_at": "2024-10-23T10:30:00.000Z"
  }
}
```

#### List Posts
```
GET /api/posts?limit=10&offset=0
```

Retrieve paginated list of posts.

**Query Parameters:**
- `limit` (optional, max 100, default 10): Number of posts to return
- `offset` (optional, default 0): Number of posts to skip

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "title": "My First Post",
      "body": "Content...",
      "created_at": "2024-10-23T10:30:00.000Z",
      "email": "user@example.com"
    }
  ],
  "pagination": {
    "limit": 10,
    "offset": 0,
    "total": 42,
    "hasMore": true
  }
}
```

#### Get Post
```
GET /api/posts/:id
```

Retrieve a single post by ID.

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "title": "My First Post",
    "body": "Content...",
    "created_at": "2024-10-23T10:30:00.000Z",
    "email": "user@example.com"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Post not found"
}
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test:watch

# Run tests with coverage
npm test -- --coverage
```

## 🔍 Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format

# Run full build (lint + test)
npm run build
```

## 🐳 Docker Commands

```bash
# Build images
docker compose build

# Start services
docker compose up -d

# Stop services
docker compose down

# View logs
docker compose logs -f

# Run migrations
docker compose run --rm migrate npm run migrate:latest

# Access database
docker compose exec db psql -U postgres -d program23102025
```

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Posts Table
```sql
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Comments Table
```sql
CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔐 Security Checklist

- ✅ HTTP security headers (Helmet)
- ✅ Rate limiting (express-rate-limit)
- ✅ Input validation (Joi)
- ✅ SQL injection protection (parameterized queries via Knex)
- ✅ Password hashing (bcryptjs)
- ✅ JWT token validation
- ✅ CORS configuration
- ✅ Environment variable validation
- ✅ Non-root Docker user
- ✅ Request logging

## 🚢 Deployment

### Docker Compose (Local/Development)
```bash
docker compose up -d
```

### Railway.app
```bash
railway link
railway up
```

### Render.com
1. Connect GitHub repository
2. Select "Web Service"
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables from `.env.example`
6. Connect PostgreSQL add-on
7. Deploy

### Fly.io
```bash
flyctl auth login
flyctl launch
flyctl deploy
```

### Generic VPS (Ubuntu)
```bash
# SSH into server
ssh ubuntu@your-server-ip

# Clone repository
git clone <repo-url>
cd program23102025

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Install dependencies
npm ci --only=production

# Run migrations
npm run migrate:latest

# Start with PM2
pm2 start src/app.js --name "program23102025"
pm2 startup
pm2 save

# Setup Nginx as reverse proxy
# ... (configure Nginx)
```

## 📝 Environment Variables

See `.env.example` for all available environment variables. Key variables:

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:password@host:5432/database
JWT_SECRET=your-long-secret-key-at-least-32-characters
POSTGRES_USER=postgres
POSTGRES_PASSWORD=secure-password
POSTGRES_DB=program23102025
```

## 🤝 API Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Specific error 1", "Specific error 2"]
}
```

## 📖 Additional Documentation

- [OpenAPI Specification](./openapi.yaml) - Full API specification in OpenAPI 3.0 format
- Database migration files are in `src/migrations/`
- Knex configuration: `knexfile.js`
- Application entry point: `src/app.js`

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker compose logs db

# Verify connection string in .env
# Test connection manually
psql "postgresql://user:password@localhost:5432/program23102025"
```

### Port Already in Use
```bash
# Kill process using port 3000
lsof -i :3000
kill -9 <PID>

# Or change port in .env
PORT=3001
```

### JWT Token Errors
- Ensure JWT_SECRET is at least 32 characters
- Check token expiration with `JWT_EXPIRATION`
- Validate token format: `Bearer <token>`

## 📄 License

MIT

## 🤵 Author

Development Team

---

For more information, see the [OpenAPI specification](./openapi.yaml) or contact the development team.
