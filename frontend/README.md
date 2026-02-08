<!-- # Frontend – Video Streaming Application -->

This frontend is a single page application built using React and Vite.  
It provides a clean, responsive user interface for uploading videos, tracking
real time processing progress, streaming processed videos, and managing users
through role based access control.

The frontend communicates with the backend using REST APIs for data operations
and Socket.io for live updates during video processing.

---

<!-- ## Project Structure -->

The frontend follows a component driven architecture with a clear separation
between UI components, application state, routing logic, and utilities.

frontend/
└── src/
├── api/
│ └── axios.js API client configuration
│
├── components/
│ ├── Navbar.jsx Navigation bar with role based links
│ ├── StatusBadge.jsx Visual status indicators
│ ├── UploadVideo.jsx Drag and drop video upload component
│ └── VideoPlayer.jsx HTML5 video player
│
├── context/
│ ├── AuthContext.jsx Authentication state management
│ ├── SocketContext.jsx WebSocket lifecycle management
│ └── VideoContext.jsx Video data state management
│
├── hooks/
│ ├── useAuth.js Authentication related helpers
│ └── useVideos.js Video operations helpers
│
├── pages/
│ ├── Dashboard.jsx Upload screen and processing queue
│ ├── Library.jsx Video library and filters
│ ├── Login.jsx User login screen
│ ├── Register.jsx User registration screen
│ └── AdminPanel.jsx User and role management
│
├── routes/
│ ├── ProtectedRoute.jsx Authentication guard
│ └── RoleRoute.jsx Role based route guard
│
├── styles/
│ ├── Dashboard.css Dashboard specific styles
│ └── Library.css Library specific styles
│
├── utils/
│ ├── hasPermission.js Permission checking logic
│ └── video.js Video utility helpers
│
├── App.jsx Application routing and layout
├── index.css Global styles and theme variables
└── main.jsx Application entry point



---

<!-- ## Getting Started

### Prerequisites -->

To run the frontend locally, the following must be available on your system.

Node.js version 18 or newer  
npm version 9 or newer  
The backend server running on port 5000  

---

<!-- ### Installation -->

Install all required dependencies by running:

```bash
npm install
cp .env.example .env
VITE_API_URL=http://localhost:5000

# Running the Application
npm run dev

# The application will be available at:
http://localhost:5173

# To generate a production build and preview it locally:
npm run build
npm run preview


# Application Architecture
# Context Providers

Global state is managed using React Context to avoid prop drilling and keep
the application predictable.

AuthContext is responsible for user authentication.
It stores the logged in user and JWT token, handles login and logout actions,
and exposes role and permission information across the application.

SocketContext manages the WebSocket connection lifecycle.
The socket connects automatically after authentication and disconnects when
the user logs out.
This context provides a shared socket instance for real time updates.

VideoContext manages video related state.
It stores the video list, handles fetching and updating videos, and synchronizes
state changes triggered by Socket.io events.

# Routing System

Routing is implemented using React Router with authentication and role checks.

Public pages include the login and registration screens.

Protected pages require authentication and include the dashboard and video library.

Admin only pages are protected by both authentication and role checks and include
the admin panel for user management.

ProtectedRoute ensures the user is logged in before rendering a page.
RoleRoute ensures the user has sufficient permissions before accessing restricted routes.

# Component Design

Pages act as smart components.
They manage state, trigger API calls, and interact with context providers.

Reusable UI elements act as presentational components.
They receive data through props and focus only on rendering.

For example, the dashboard page manages upload logic while the UploadVideo
component focuses only on the upload UI.

# Real Time Updates

The frontend uses Socket.io to receive live updates during video processing.

When a user logs in, a socket connection is established.
The client joins a room based on the user ID.
The backend emits progress updates while processing videos.
The frontend updates progress bars and status indicators instantly.

Events handled by the frontend include processing progress updates and
processing completion notifications.

# Role Based User Interface

The user interface adapts based on the logged in user’s role.

Viewers can watch videos that are marked as safe but cannot upload or manage content.

Editors can upload videos and view all videos within the tenant but cannot delete
videos or access the admin panel.

Admins have full access.
They can upload and delete videos, view all content, and manage user roles.

Role checks are implemented both at the routing level and within components
to ensure a consistent experience.

# Core Features
# User Authentication

The registration screen collects basic user information and performs
client side validation.

The first user registered within a tenant is automatically assigned
the Admin role.
All subsequent users are registered as Viewers by default.

The login screen authenticates users and stores the JWT token securely
for subsequent requests.

# Video Upload and Processing

The dashboard provides a drag and drop upload interface.

Files are validated before upload to ensure supported formats and size limits.

During upload and processing, progress is displayed in real time.

Once processing is complete, the video status is updated automatically
and reflected across the application.

# Video Library

The library displays all videos belonging to the user’s tenant.

Videos can be filtered by status such as processing, safe, or flagged.

Each video displays a clear status indicator and can be played directly
within the application.

Admins are additionally given the option to delete videos.

# Video Player

The video player is built using the native HTML5 video element.

It supports seeking through HTTP range requests and handles loading
and error states gracefully.

Authentication is handled using a token passed in the stream URL.

# Admin Panel

The admin panel allows administrators to manage users within their tenant.

Admins can view user details and change roles as required.

Role updates take effect immediately across the application.



# Security Considerations

JWT tokens are stored in localStorage and included in all authenticated requests.

Role based UI rendering prevents unauthorized actions on the client side.

Backend authorization remains the primary security layer.

File validation is performed on both the client and server to ensure safety.

# Development Best Practices

Global state is kept minimal and predictable using Context.

API calls are wrapped in proper error handling logic.

Loading states and user friendly error messages are displayed consistently.

Components are kept small, reusable, and easy to reason about.

# Technology Stack

Frontend framework used is React with Vite as the build tool.

Routing is handled using React Router.

HTTP communication is handled using Axios.

Real time communication is handled using Socket.io Client.

Styling is done using vanilla CSS with responsive layouts.