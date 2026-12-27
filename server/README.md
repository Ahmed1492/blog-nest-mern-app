# Blog Nest - Server

A robust Node.js/Express backend API for the Blog Nest platform. Features JWT authentication, MongoDB database, Cloudinary image storage, and AI-powered content generation using Google Gemini.

## Features

- **RESTful API**: Clean and organized API endpoints
- **Authentication**: JWT-based admin authentication
- **Database**: MongoDB with Mongoose ODM
- **Image Storage**: Cloudinary integration for blog images
- **AI Integration**: Google Gemini AI for content generation
- **Comment System**: User comments with approval workflow
- **Blog Management**: CRUD operations for blog posts
- **Publish Control**: Toggle blog visibility (draft/published)
- **CORS Support**: Configured for cross-origin requests
- **Serverless Ready**: Optimized for Vercel deployment

## Tech Stack

- **Node.js** - Runtime environment
- **Express 5** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **Cloudinary** - Image storage and CDN
- **Multer** - File upload handling
- **Google Gemini AI** - AI content generation
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## Project Structure

```
server/
├── config/
│   ├── cloudinary.js      # Cloudinary configuration
│   ├── gemini.js          # Google Gemini AI setup
│   └── imageKit.js        # ImageKit configuration (alternative)
├── db/
│   ├── connection.js      # MongoDB connection
│   └── models/
│       ├── blog.model.js  # Blog schema
│       └── comment.model.js # Comment schema
├── src/
│   ├── controllers/
│   │   ├── admin.controller.js    # Admin operations
│   │   ├── blog.controller.js     # Blog CRUD
│   │   └── comment.controller.js  # Comment management
│   ├── middleware/
│   │   ├── auth.js        # JWT authentication
│   │   └── multer.js      # File upload config
│   └── routes/
│       ├── admin.router.js    # Admin routes
│       ├── blog.router.js     # Blog routes
│       └── comment.router.js  # Comment routes
├── .env                   # Environment variables
├── index.js              # Server entry point
├── package.json          # Dependencies
└── vercel.json           # Vercel deployment config
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the server directory:
   ```env
   # Server
   PORT=2000

   # Database
   MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net

   # Admin Credentials
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=your_secure_password

   # JWT
   JWT_SECRET=your_jwt_secret_key

   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret

   # Google Gemini AI
   GEMINI_API_KEY=your_gemini_api_key

   # ImageKit (Optional)
   IMAGEKIT_PUBLIC_KEY=your_public_key
   IMAGEKIT_PRIVATE_KEY=your_private_key
   IMAGEKIT_URL_ENDPOINT=your_url_endpoint
   ```

4. **Start development server**
   ```bash
   npm run server
   ```

   The API will be available at `http://localhost:2000`

## Available Scripts

- `npm run server` - Start development server with nodemon (auto-reload)

## API Endpoints

### Admin Routes (`/api/admin`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/login` | No | Admin login |
| GET | `/dashboard-data` | Yes | Get dashboard statistics |

### Blog Routes (`/api/blog`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/create-blog` | Yes | Create new blog (with image upload) |
| GET | `/` | No | Get all published blogs |
| GET | `/admin-blogs` | No | Get all blogs (admin view) |
| GET | `/:id` | No | Get blog by ID |
| POST | `/delete-blog` | Yes | Delete blog by ID |
| POST | `/toggle-publish` | Yes | Toggle blog publish status |
| POST | `/generate` | No | Generate blog content with AI |

### Comment Routes (`/api/comment`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/add` | No | Add new comment |
| POST | `/blog-comments` | No | Get approved comments for a blog |
| GET | `/` | No | Get all approved comments |
| GET | `/comments-admin` | Yes | Get all comments (admin view) |
| POST | `/delete/:id` | Yes | Delete comment by ID |
| POST | `/approve-comment` | Yes | Approve a comment |

## Database Models

### Blog Model
```javascript
{
  title: String (required),
  subTitle: String,
  description: String (required),
  category: String (required),
  image: String (required),
  isPublished: Boolean (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  name: String (required),
  content: String (required),
  blog: ObjectId (ref: 'blog', required),
  isApproved: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Login Flow
1. Admin sends credentials to `/api/admin/login`
2. Server validates credentials against environment variables
3. Server generates JWT token (valid for 30 days)
4. Client stores token and includes it in subsequent requests

### Protected Routes
Protected routes require the `Authorization` header:
```
Authorization: Bearer <token>
```

The `isAuth` middleware validates the token and extracts admin email.

## Middleware

### Authentication Middleware (`auth.js`)
- Validates JWT tokens
- Extracts admin email from token
- Protects admin-only routes

### File Upload Middleware (`multer.js`)
- Handles multipart/form-data
- Integrates with Cloudinary storage
- Supports image uploads for blog posts

## External Services

### MongoDB
- Database for storing blogs and comments
- Connection pooling for serverless environments
- Automatic reconnection handling

### Cloudinary
- Image storage and CDN
- Automatic image optimization
- Direct URL access to uploaded images

### Google Gemini AI
- AI-powered content generation
- Generates formatted blog content
- Supports custom prompts

### ImageKit (Alternative)
- Alternative image storage solution
- Configuration included but not actively used

## Error Handling

All endpoints return JSON responses with the following structure:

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
  "err": "Error details"
}
```

## CORS Configuration

The server is configured to accept requests from:
- `https://blog-nest-client.vercel.app` (production)
- `http://localhost:5173` (development)

CORS settings:
- Credentials: enabled
- Methods: GET, POST, PUT, DELETE, OPTIONS

## Database Connection

The connection uses a caching mechanism for serverless environments:
- Reuses existing connections
- Prevents connection exhaustion
- Optimized for Vercel serverless functions

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel deploy
   ```

3. Set environment variables in Vercel dashboard

The `vercel.json` configuration is already set up for serverless deployment.

### Environment Variables on Vercel
Add all environment variables from `.env` to your Vercel project settings.

## Security Best Practices

- JWT tokens expire after 30 days
- Admin credentials stored in environment variables
- Password hashing with bcrypt
- CORS restrictions
- Input validation on all endpoints
- MongoDB injection prevention via Mongoose

## Development Tips

### Testing API Endpoints
Use tools like Postman or Thunder Client to test endpoints.

### Database Seeding
Create a seed script to populate initial data for development.

### Logging
Add logging middleware for better debugging:
```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

## Common Issues

### MongoDB Connection
- Ensure MongoDB URL is correct
- Check network access in MongoDB Atlas
- Verify database name in connection string

### Cloudinary Upload
- Verify API credentials
- Check file size limits
- Ensure correct folder permissions

### JWT Errors
- Verify JWT_SECRET is set
- Check token expiration
- Ensure proper Authorization header format

## Performance Optimization

- Connection pooling for MongoDB
- Cloudinary CDN for image delivery
- Efficient database queries with indexes
- Serverless-optimized connection handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.
