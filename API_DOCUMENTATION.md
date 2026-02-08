# API Documentation

This document describes the REST APIs exposed by the backend of the
Video Streaming Application.

The APIs are used by the frontend to handle user authentication,
video uploads, real-time processing updates, video streaming, and
admin operations.

---

## Base URL

For local development, the backend runs on:

http://localhost:5000

All endpoints listed below are relative to this base URL.

---

## Authentication

The application uses JSON Web Tokens for authentication.

After login, the client receives a JWT token.
This token must be included in the Authorization header for all
protected requests.

Authorization header format:

Authorization: Bearer <token>

---

## Auth APIs

### Register User

Endpoint:
POST /auth/register

Description:
Creates a new user account.  
The first registered user becomes an ADMIN.
Subsequent users are created with VIEWER role by default.

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Success response
{
  "message": "User registered successfully"
}

// Login User

Endpoint
POST /auth/login

Description
Authenticates a user and returns a JWT token.

Request body
{
  "email": "john@example.com",
  "password": "password123"
}

Success response
{
  "token": "<jwt_token>",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "role": "ADMIN",
    "tenantId": "tenant_id"
  }
}


// Video APIs
// Upload Video

Endpoint
POST /videos/upload

Access
EDITOR or ADMIN

Description
Uploads a video file and starts the sensitivity processing workflow.

Request type
multipart/form-data

Form field
video (video file)


Success response
{
  "_id": "video_id",
  "title": "sample.mp4",
  "status": "PROCESSING"
}

// List Videos

Endpoint
GET /videos

Access
Authenticated users

Description
Returns all videos belonging to the user’s tenant.

Success response

[
  {
    "_id": "video_id",
    "title": "sample.mp4",
    "status": "SAFE"
  }
]


// Stream Video

Endpoint
GET /videos/:id/stream

Access
Authenticated users

Description
Streams video content using HTTP range requests.
Supports seeking and partial content delivery.

Required headers
Authorization: Bearer <token>
Range: bytes=0-1023

Response
206 Partial Content

// Delete Video

Endpoint
DELETE /videos/:id

Access
ADMIN

Description
Deletes a video and removes it from storage.

Success response
{
  "message": "Video deleted successfully"
}


// Admin APIs
// List Users

Endpoint
GET /admin/users

Access
ADMIN

Description
Returns all users belonging to the same tenant.

Update User Role

Endpoint
PUT /admin/users/:id/role

Access
ADMIN

Description
Updates the role of a user.

// Request body
{
  "role": "EDITOR"
}
Error Handling

Common error responses include:

401 Unauthorized
403 Forbidden
404 Not Found
500 Internal Server Error

Errors are returned in JSON format with  message.
```
