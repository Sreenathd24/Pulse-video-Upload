# Video Upload, Sensitivity Processing, and Streaming Application

A full-stack video streaming platform with real-time processing updates, content sensitivity analysis, and role-based access control.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [User Roles & Permissions](#user-roles--permissions)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Key Design Decisions](#key-design-decisions)

---

## ✨ Features

### Core Functionality
- **Video Upload System**: Secure video uploads with drag-and-drop support (MP4, WebM, Ogg)
- **Content Sensitivity Analysis**: Automatic flagging of sensitive content
- **Real-time Processing Updates**: Live progress tracking via WebSockets
- **HTTP Range-Based Streaming**: Efficient video streaming with seek support
- **Multi-Tenant Architecture**: Complete tenant isolation
- **Role-Based Access Control (RBAC)**: Viewer, Editor, and Admin roles

### User Experience
- Responsive modern UI with real-time dashboard updates
- Video library with status filtering (Processing, Safe, Flagged)
- HTML5 video player with authentication
- Progress indicators for uploads and processing
- Admin dashboard for user management

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express 5.x
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time**: Socket.io
- **File Upload**: Multer
- **Password Hashing**: bcryptjs

### Frontend
- **Framework**: React 19.x
- **Build Tool**: Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Real-time**: Socket.io Client
- **Styling**: Vanilla CSS

---

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend (React + Vite)              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  Dashboard │  │  Library   │  │   Admin    │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│         │                │                │                  │
│         └────────────────┴────────────────┘                  │
│                         │                                    │
│              ┌──────────┴──────────┐                        │
│              │   Axios (REST API)  │                        │
│              │  Socket.io (WebSocket)                       │
│              └──────────┬──────────┘                        │
└─────────────────────────┼───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend (Node + Express)                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Authentication Middleware (JWT)                    │    │
│  │  Authorization Middleware (RBAC)                    │    │
│  └────────────────────────────────────────────────────┘    │
│         │                                                    │
│  ┌──────┴─────────┬───────────────┬──────────────┐        │
│  │  Auth Routes   │  Video Routes │ Admin Routes │        │
│  └────────────────┴───────────────┴──────────────┘        │
│         │                  │                                │
│  ┌──────┴──────────────────┴───────────────┐              │
│  │     Video Processing Service            │              │
│  │  (Sensitivity Analysis + Progress)      │              │
│  └──────────────────┬──────────────────────┘              │
│                     │                                       │
│           ┌─────────┴─────────┐                            │
│           │   Socket.io Server │                            │
│           └─────────┬─────────┘                            │
└─────────────────────┼───────────────────────────────────────┘
                      │
                      ▼
            ┌─────────────────┐
            │    MongoDB      │
            │  - Users        │
            │  - Videos       │
            └─────────────────┘
```

**Data Flow:**
1. User uploads video → Frontend validates → Backend validates (type, size)
2. Backend saves video file → Creates DB record → Initiates processing
3. Processing service analyzes content → Emits real-time progress via Socket.io
4. Frontend receives updates → Updates UI in real-time
5. On completion, video status changes to SAFE or FLAGGED
6. Users stream videos via HTTP range requests

---

##  Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **MongoDB**: v6.x or higher (running locally or accessible remotely)

---

##  Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Video streaming pulse"
```

### 2. Install Backend Dependencies
```bash
cd Backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

---

##  Configuration

### Backend Configuration

1. Copy the example environment file:
```bash
cd Backend
cp .env.example .env
```

2. Edit `.env` with your configuration:
```env
MONGO_URI=mongodb://localhost:27017/video-streaming-app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**Important**: 
- Use a strong random JWT_SECRET in production
- Ensure MongoDB is running and accessible

### Frontend Configuration

1. Copy the example environment file:
```bash
cd frontend
cp .env.example .env
```

2. Edit `.env`:
```env
VITE_API_URL=http://localhost:5000
```

---

##  Running the Application

### Start MongoDB
```bash
# On Windows (if installed as service)
net start MongoDB

# On macOS/Linux
sudo systemctl start mongod
```

### Start Backend Server
```bash
cd Backend
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend Development Server
```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
```

### Access the Application
Open your browser and navigate to: `http://localhost:5173`

---

##  User Roles & Permissions

### Viewer (Default)
- **Access**: Read-only
- **Permissions**:
  - View video library (SAFE videos only)
  - Stream SAFE videos
- **Restrictions**:
  - Cannot upload videos
  - Cannot view FLAGGED content
  - Cannot access admin panel

### Editor
- **Access**: Content creator
- **Permissions**:
  - All Viewer permissions
  - Upload videos
  - View processing status
  - See FLAGGED content
  - Manage own videos
- **Restrictions**:
  - Cannot delete videos
  - Cannot access admin panel
  - Cannot modify user roles

### Admin
- **Access**: Full system control
- **Permissions**:
  - All Editor permissions
  - Delete any video
  - View all tenant data
  - Access admin dashboard
  - Manage user roles
  - View FLAGGED content with override

---

##  API Documentation

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "message": "Registered"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "VIEWER",
    "tenantId": "john@example.com"
  }
}
```

### Video Endpoints

All video endpoints require authentication. Include JWT token:
```http
Authorization: Bearer <token>
```

#### Upload Video
```http
POST /videos/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
- video: <file> (MP4, WebM, or Ogg, max 200MB)

Required Role: EDITOR or ADMIN

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "my-video.mp4",
  "filePath": "uploads/1707395234567.mp4",
  "status": "PROCESSING",
  "uploadedBy": "507f1f77bcf86cd799439012",
  "tenantId": "john@example.com"
}
```

#### List Videos
```http
GET /videos
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "my-video.mp4",
    "filePath": "uploads/1707395234567.mp4",
    "status": "SAFE",
    "sensitivityScore": 0.1,
    "uploadedBy": "507f1f77bcf86cd799439012",
    "tenantId": "john@example.com"
  }
]
```

#### Stream Video
```http
GET /videos/:id/stream
Authorization: Bearer <token>
Range: bytes=0-1023 (optional)

Response: 206 Partial Content (if Range header present)
Response: 200 OK (if no Range header)
Content-Type: video/mp4
Content-Range: bytes 0-1023/5242880
```

#### Delete Video
```http
DELETE /videos/:id
Authorization: Bearer <token>

Required Role: ADMIN

Response: 200 OK
{
  "message": "Video deleted successfully"
}
```

### Admin Endpoints

#### Get All Users (Tenant-Scoped)
```http
GET /admin/users
Authorization: Bearer <token>

Required Role: ADMIN

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "EDITOR",
    "tenantId": "admin@example.com"
  }
]
```

#### Update User Role
```http
PUT /admin/users/:id/role
Authorization: Bearer <token>
Content-Type: application/json

Required Role: ADMIN

{
  "role": "EDITOR"
}

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "EDITOR",
  "tenantId": "admin@example.com"
}
```

### WebSocket Events

#### Client → Server
```javascript
// Join user-specific room
socket.emit('join', `user:${userId}`);
```

#### Server → Client
```javascript
// Video processing progress (emitted every 1 second)
socket.on('video-progress', (data) => {
  // data: { id: videoId, progress: 20 }
});

// Video processing complete
socket.on('video-complete', (video) => {
  // video: { _id, title, status: "SAFE" | "FLAGGED", ... }
});
```

---

##  Project Structure

```
Video streaming pulse/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                 # MongoDB connection
│   │   │   └── env.js                # Environment variables
│   │   ├── controllers/
│   │   │   ├── auth.controller.js    # Authentication logic
│   │   │   └── video.controller.js   # Video CRUD operations
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js    # JWT verification
│   │   │   ├── authorize.middleware.js # RBAC enforcement
│   │   │   └── error.middleware.js   # Global error handler
│   │   ├── models/
│   │   │   ├── User.js               # User schema
│   │   │   └── Video.js              # Video schema
│   │   ├── routes/
│   │   │   ├── auth.routes.js        # Auth endpoints
│   │   │   ├── admin.routes.js       # Admin endpoints
│   │   │   └── video.routes.js       # Video endpoints
│   │   ├── services/
│   │   │   └── videoProcessing.service.js # Content analysis
│   │   ├── sockets/
│   │   │   └── socket.js             # WebSocket handlers
│   │   ├── utils/
│   │   │   └── fileUpload.js         # Multer configuration
│   │   ├── app.js                    # Express app setup
│   │   └── server.js                 # Server entry point
│   ├── uploads/                      # Video storage directory
│   ├── .env.example                  # Environment template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js              # Axios instance + interceptors
│   │   │   ├── auth.api.js           # Auth API calls
│   │   │   └── video.api.js          # Video API calls
│   │   ├── components/
│   │   │   ├── Navbar.jsx            # Navigation bar
│   │   │   ├── UploadVideo.jsx       # Upload UI component
│   │   │   ├── VideoPlayer.jsx       # HTML5 player with auth
│   │   │   ├── StatusBadge.jsx       # Video status indicator
│   │   │   └── ProgressBar.jsx       # Progress visualization
│   │   ├── context/
│   │   │   ├── AuthContext.jsx       # Auth state management
│   │   │   ├── SocketContext.jsx     # WebSocket connection
│   │   │   └── VideoContext.jsx      # Video state management
│   │   ├── pages/
│   │   │   ├── Login.jsx             # Login page
│   │   │   ├── Register.jsx          # Registration page
│   │   │   ├── Dashboard.jsx         # Upload + Processing queue
│   │   │   ├── Library.jsx           # Video library
│   │   │   └── Admin.jsx             # User management
│   │   ├── routes/
│   │   │   ├── ProtectedRoute.jsx    # Auth guard
│   │   │   └── RoleRoute.jsx         # Role-based guard
│   │   ├── styles/
│   │   │   ├── Dashboard.css         # Dashboard styles
│   │   │   └── Auth.css              # Auth page styles
│   │   ├── utils/
│   │   │   ├── hasPermission.js      # RBAC helper
│   │   │   ├── video.js              # Video utilities
│   │   │   └── authStorage.js        # localStorage helpers
│   │   ├── App.jsx                   # Root component + routing
│   │   ├── main.jsx                  # React entry point
│   │   └── index.css                 # Global styles
│   ├── .env.example                  # Environment template
│   ├── vite.config.js                # Vite configuration
│   └── package.json
│
└── README.md                         # This file
```

---

##  Key Design Decisions

### Multi-Tenancy Strategy
- **TenantId Assignment**: Each user's email is used as their tenantId during registration
- **Isolation**: All database queries filter by tenantId to ensure data isolation
- **Admin Override**: Admin role can access cross-tenant data for system management

### Sensitivity Analysis
- **Algorithm**: Keyword-based deterministic analysis for demonstration
  - Videos with "unsafe" or "flagged" in the title → FLAGGED (score: 0.9)
  - All other videos → SAFE (score: 0.1)
- **Rationale**: Simple, predictable, suitable for assignment demonstration
- **Production Note**: Replace with ML model or external API (e.g., AWS Rekognition)

### Real-time Processing
- **Implementation**: Simulated 5-second processing with 20% increments
- **WebSocket Events**:
  - `video-progress`: Emitted every second with progress percentage
  - `video-complete`: Emitted when processing finishes
- **Scalability**: In production, use message queue (RabbitMQ/Redis) for long-running tasks

### Authentication
- **JWT Payload**: Contains `{ id, role, tenantId }`
- **Token Delivery**: Header (`Authorization: Bearer`) or query param (`?token=`)
- **No Expiration**: Current implementation for development convenience
  - **Production TODO**: Add `expiresIn: "24h"` and implement refresh tokens

### File Storage
- **Local Filesystem**: Videos stored in `Backend/uploads/`
- **Filename Strategy**: Timestamp + original extension prevents collisions
- **Production Alternative**: Use cloud storage (AWS S3, Azure Blob, Google Cloud Storage)

### Error Handling
- **Global Middleware**: Catches all unhandled errors
- **Specific Handlers**: MongoDB errors, JWT errors, validation errors
- **Client Response**: Consistent JSON error format `{ error: "message" }`

### Role Hierarchy
```
VIEWER < EDITOR < ADMIN
   │       │        │
   │       │        └─── All EDITOR permissions + delete, user management, cross-tenant access
   │       └───────────── All VIEWER permissions + upload, manage videos
   └───────────────────── Read-only access to SAFE content
```

---

##  Security Considerations

### Implemented
 JWT-based authentication  
 Password hashing with bcryptjs  
 Role-based authorization  
 File type and size validation (both client and server)  
 Tenant isolation in database queries  
 CORS enabled  
 Input validation  

### Production Recommendations
 Add JWT expiration and refresh tokens  
 Implement rate limiting (e.g., express-rate-limit)  
 Add HTTPS in production  
 Sanitize file uploads (anti-virus scanning)  
 Use helmet.js for security headers  
 Implement CSRF protection  
 Add request validation with Joi or Yup  
 Store JWT_SECRET in secure vault (AWS Secrets Manager, Azure Key Vault)  

---

##  Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### CORS Error in Browser
```
Access to XMLHttpRequest at 'http://localhost:5000' from origin 'http://localhost:5173' has been blocked by CORS policy
```
**Solution**: Ensure backend CORS is enabled (already configured in `app.js`)

### JWT Token Invalid
```
401 Unauthorized: Invalid or expired token
```
**Solution**: 
1. Clear browser localStorage
2. Log in again to get a fresh token

### File Upload Fails
```
400 Bad Request: Invalid file type
```
**Solution**: Ensure video format is MP4, WebM, or Ogg and under 200MB

---

##  Testing the Application

### Manual Testing Flow

1. **Register User**:
   - Go to `/register`
   - Create account (default role: VIEWER)

2. **Login**:
   - Use credentials to login
   - Observe token storage in browser DevTools → Application → Local Storage

3. **Test Viewer Permissions**:
   - Try to upload (should not see upload section)
   - View library (should only see SAFE videos)

4. **Upgrade to Editor**:
   - Register another account
   - Manually update role in MongoDB:
     ```javascript
     db.users.updateOne(
       { email: "editor@test.com" },
       { $set: { role: "EDITOR" } }
     )
     ```
   - Login as editor
   - Upload a video with "safe" in the name
   - Watch real-time processing updates

5. **Test Content Sensitivity**:
   - Upload video with "unsafe" in filename → Should be marked FLAGGED
   - Upload normal video → Should be marked SAFE

6. **Test Admin Features**:
   - Create admin user:
     ```javascript
     db.users.updateOne(
       { email: "admin@test.com" },
       { $set: { role: "ADMIN" } }
     )
     ```
   - Access `/admin`
   - Change user roles
   - Delete videos

---

##  Deployment

### Backend Deployment (Example: Heroku)
1. Add `Procfile`:
   ```
   web: node src/server.js
   ```
2. Set environment variables in Heroku dashboard
3. Deploy:
   ```bash
   heroku create video-streaming-backend
   git subtree push --prefix Backend heroku main
   ```

### Frontend Deployment (Example: Netlify)
1. Build production bundle:
   ```bash
   npm run build
   ```
2. Deploy `dist/` folder to Netlify
3. Set environment variable `VITE_API_URL` to backend URL

---

##  License

This project is created for educational/assignment purposes.

---

##  Author

**Sree**  
Video Streaming Application - Full Stack Project

---

##  Support

For issues or questions:
1. Check the troubleshooting section above
2. Review error logs in browser console (F12) and backend terminal
3. Ensure all environment variables are correctly set

---

**Last Updated**: February 8, 2026
