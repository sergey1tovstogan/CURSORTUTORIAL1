# 🚀 Quick Start Guide

Get the Program23102025 application up and running in 5 minutes!

## Prerequisites

- Docker & Docker Compose installed
- Git (optional, if cloning)

## Option 1: Docker (Recommended - 2 minutes)

```bash
# 1. Copy environment file
cp .env.example .env

# 2. Build and start all services
docker compose up -d

# 3. Run migrations
docker compose run --rm migrate npm run migrate:latest

# 4. Verify services are running
docker compose ps

# 5. Check health endpoint
curl http://localhost:3000/health
```

✅ **Done!** Application is running at `http://localhost:3000`

Visit `http://localhost:3000/create-post.html` to see the form.

---

## Option 2: Local Development (Node.js installed - 3 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Copy and configure environment
cp .env.example .env

# 3. Start PostgreSQL with Docker
docker run -d \
  --name postgres-dev \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=program23102025 \
  -p 5432:5432 \
  postgres:15-alpine

# 4. Run migrations
npm run migrate:latest

# 5. Start development server
npm run dev
```

✅ **Done!** Server runs at `http://localhost:3000` with hot-reload enabled

---

## First Steps

### 1. Generate a JWT Token

For testing the API, you need a JWT token. Generate one:

```bash
# Using Node.js REPL (temporary solution - not for production)
node << 'EOF'
const jwt = require('jsonwebtoken');
const token = jwt.sign(
  { id: 1, email: 'test@example.com' },
  'your-super-secret-jwt-key-change-this-in-production-min-32-chars',
  { expiresIn: '24h' }
);
console.log(token);
EOF
```

Or use the frontend form and store the token in localStorage:

```javascript
// In browser console on create-post.html
localStorage.setItem('token', 'your-jwt-token-here');
```

### 2. Create a Post via API

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "body": "This is my first post content"
  }'
```

Expected response (201):
```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "id": 1,
    "user_id": 1,
    "title": "My First Post",
    "body": "This is my first post content",
    "created_at": "2024-10-23T10:30:00.000Z",
    "updated_at": "2024-10-23T10:30:00.000Z"
  }
}
```

### 3. List Posts

```bash
curl http://localhost:3000/api/posts?limit=10&offset=0
```

### 4. Get Single Post

```bash
curl http://localhost:3000/api/posts/1
```

---

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode (auto-rerun on changes)
npm test:watch

# Run tests with coverage report
npm test -- --coverage
```

---

## Code Quality

```bash
# Lint code
npm run lint

# Format code with Prettier
npm run format

# Run complete build (lint + test)
npm run build
```

---

## Useful Docker Commands

```bash
# View logs
docker compose logs -f app

# Access PostgreSQL database
docker compose exec db psql -U postgres -d program23102025

# Stop all services
docker compose down

# Remove volumes (clean database)
docker compose down -v

# Rebuild images after code changes
docker compose build

# Run specific service
docker compose up db
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | No | Health check |
| POST | `/api/posts` | Yes | Create post |
| GET | `/api/posts` | No | List posts (paginated) |
| GET | `/api/posts/:id` | No | Get single post |

---

## Environment Variables

Key variables to customize:

```env
PORT=3000                              # Server port
JWT_SECRET=your-secret-key             # JWT signing secret (>= 32 chars)
POSTGRES_PASSWORD=password             # Database password
DATABASE_URL=postgresql://...          # Full database connection string
```

See `.env.example` for all available variables.

---

## Troubleshooting

### Port 3000 already in use?

```bash
# Find and kill process using port 3000
lsof -i :3000
kill -9 <PID>

# Or change port in .env
PORT=3001
```

### Database connection errors?

```bash
# Check if PostgreSQL is running
docker compose ps db

# View database logs
docker compose logs db

# Manually test connection
docker compose exec db psql -U postgres -d program23102025
```

### Tests failing?

```bash
# Clear test cache
npm test -- --clearCache

# Run specific test file
npm test tests/posts.test.js

# Run tests with verbose output
npm test -- --verbose
```

### Git issues?

```bash
# Reset migrations status
npm run migrate:rollback

# Check migration history
npm run migrate:list (if supported)
```

---

## Project Structure

```
program23102025/
├── src/
│   ├── app.js              # Express app entry point
│   ├── config/             # Configuration files
│   ├── controllers/        # Request handlers
│   ├── services/           # Business logic
│   ├── routes/             # API routes
│   ├── middlewares/        # Express middleware
│   ├── migrations/         # Database migrations
│   └── utils/              # Utility functions
├── public/                 # Static files (HTML, CSS, JS)
├── tests/                  # Jest test files
├── .github/workflows/      # CI/CD pipelines
├── docker-compose.yml      # Docker Compose config
├── Dockerfile              # Docker image definition
├── package.json            # Node dependencies
├── knexfile.js             # Knex migration config
├── openapi.yaml            # API documentation
├── README.md               # Full documentation
└── SECURITY.md             # Security checklist
```

---

## Next Steps

1. **Read Full Documentation**
   - Check [README.md](./README.md) for complete API docs
   - Review [SECURITY.md](./SECURITY.md) for security best practices
   - See [openapi.yaml](./openapi.yaml) for OpenAPI specification

2. **Customize for Your Use Case**
   - Modify database schema in `src/migrations/`
   - Add more routes in `src/routes/`
   - Implement business logic in `src/services/`

3. **Deploy to Production**
   - Use Docker Compose or Kubernetes
   - Follow [README.md deployment section](./README.md#-deployment)
   - Review security checklist before deploying

4. **Monitor and Scale**
   - Set up logging aggregation
   - Configure monitoring alerts
   - Plan for horizontal scaling

---

## Need Help?

- Check [README.md](./README.md) - Comprehensive documentation
- Review [SECURITY.md](./SECURITY.md) - Security guidelines
- See [openapi.yaml](./openapi.yaml) - API specification
- Check test files in `tests/` - Usage examples

---

## 🎉 You're All Set!

You now have a production-ready Node.js application with:
- ✅ Express REST API
- ✅ PostgreSQL database
- ✅ JWT authentication
- ✅ Input validation
- ✅ Error handling
- ✅ Docker containerization
- ✅ Unit tests
- ✅ CI/CD pipeline
- ✅ Security best practices
- ✅ Complete documentation

**Happy coding!** 🚀
