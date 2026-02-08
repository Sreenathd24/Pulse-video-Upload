
# Architecture Overview

This document explains the overall system architecture of the
Video Streaming Application.

It describes how the frontend, backend, database, and file storage
work together to provide video upload, processing, and streaming
capabilities with real-time updates.

---

## High-Level Architecture

The system is divided into three main layers.

Frontend  
Backend  
Database and File Storage  

Each layer has a clearly defined responsibility.

---

## Frontend Layer

The frontend is a single-page application built using React and Vite.

Its responsibilities include:
- User registration and login
- Video upload interface
- Real-time display of processing progress
- Video library and playback
- Role-based UI rendering

The frontend communicates with the backend using REST APIs for data
operations and Socket.io for real-time updates.

---

## Backend Layer

The backend is built using Node.js and Express.

Its responsibilities include:
- Authentication and authorization using JWT
- Role-based access control
- Video upload validation and storage
- Sensitivity analysis processing
- Streaming videos using HTTP range requests
- Emitting real-time processing updates

The backend exposes REST endpoints and hosts a Socket.io server
for real-time communication.

---

## Data Layer

MongoDB is used as the primary database.

It stores:
- User accounts and roles
- Video metadata
- Processing status and sensitivity scores
- Tenant identifiers

All database queries are scoped using tenant IDs to ensure data isolation.

---

## File Storage

Uploaded video files are stored on the local filesystem during development.

The backend streams video files directly from storage using HTTP range requests.

For production environments, this storage layer can be replaced with
cloud-based storage such as AWS S3 without major architectural changes.

---

## Real-Time Processing Flow

When a user uploads a video:
1. The backend saves the file and creates a database record
2. Video processing starts in the background
3. Progress updates are emitted using Socket.io
4. The frontend updates progress indicators in real time
5. Final status is emitted when processing completes

---

## Security Architecture

Security is implemented across multiple layers:
- JWT-based authentication
- Role-based access control
- Tenant-based data isolation
- File validation and size limits
- Centralized error handling

Sensitive operations are accessible only to authorized users.

---

## Scalability Considerations

The current architecture is designed for local development.

For production use, the system can be scaled by:
- Moving file storage to cloud services
- Using background workers for video processing
- Adding caching for frequently accessed data
- Deploying multiple backend instances behind a load balancer

---

## Summary

This architecture provides a clean and maintainable foundation for
a full-stack video streaming application.

It balances simplicity for development with flexibility for
future production deployment.
