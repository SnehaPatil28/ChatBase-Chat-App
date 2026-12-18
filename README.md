# ChatBase Chat App

A MERN-stack chat application under development. The React frontend is served by Vite, and the Express backend provides authentication routes backed by MongoDB and JWT cookies.

## Features

- React 19 + Vite frontend
- Express 5 REST API
- MongoDB integration with Mongoose
- Password hashing with bcrypt
- JWT authentication stored in an HTTP-only cookie
- User signup endpoint

## Current implementation status

| Area | Status |
| --- | --- |
| Signup | Implemented |
| Login | Placeholder |
| Logout | Placeholder |
| Chat UI | Vite starter screen |
| Real-time messaging | Not implemented |
| Socket.IO | Backend dependency installed; server integration pending |

## Tech stack

### Frontend

- React 19
- Vite 8
- JavaScript / JSX
- ESLint

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose 9
- bcryptjs
- JSON Web Tokens
- cookie-parser
- Socket.IO
- dotenv

## Project structure

```text
ChatBase-Chat-App/
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── auth.controller.js
│   │   ├── lib/
│   │   │   ├── db.js
│   │   │   └── utils.js
│   │   ├── models/
│   │   │   └── user.model.js
│   │   ├── routes/
│   │   │   └── auth.route.js
│   │   └── index.js
│   ├── .env
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB database (MongoDB Atlas or a local MongoDB instance)
- Git

## Environment configuration

Create `Backend/.env` from `Backend/.env.example`:

```text
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/chatbase
JWT_SECRET=replace-with-a-long-random-secret
NODE_ENV=development
```

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | Yes | Backend server port |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret used to sign and verify JWTs |
| `NODE_ENV` | No | Set to `development` locally or `production` when deployed |

Never commit real secrets or `.env` files.

## Installation

From the repository root, install both applications:

```powershell
cd Backend
npm install

cd ..\Frontend
npm install
```

## Running the application

Start the backend:

```powershell
cd Backend
npm run dev
```

The API listens on `http://localhost:5001` by default.

Start the frontend in a second terminal:

```powershell
cd Frontend
npm run dev
```

Vite prints the local frontend URL, normally `http://localhost:5173`.

To stop either process, press `Ctrl+C`.

## API workflow

Base URL:

```text
http://localhost:5001/api/auth
```

### Signup

**Endpoint**

```text
POST /signup
```

**Request body**

```json
{
  "fullName": "Sneha Patil",
  "email": "sneha@example.com",
  "password": "secret123"
}
```

**Success response**

```json
{
  "_id": "<mongodb-user-id>",
  "fullName": "Sneha Patil",
  "email": "sneha@example.com",
  "profilePic": ""
}
```

The response also sets an HTTP-only `jwt` cookie that expires after 7 days.

**Example request**

```powershell
curl.exe -i http://localhost:5001/api/auth/signup `
  -H "Content-Type: application/json" `
  -d '{\"fullName\":\"Sneha Patil\",\"email\":\"sneha@example.com\",\"password\":\"secret123\"}'
```

### Login

```text
POST /login
```

This route is currently a placeholder and returns `LogIn`.

### Logout

```text
GET /logout
```

This route is currently a placeholder and returns `logout`.

## Authentication workflow

1. The client submits signup details.
2. The backend validates that all fields exist and that the password has at least 6 characters.
3. Mongoose checks whether the email is already registered.
4. bcrypt creates a salt and hashes the password.
5. The user is saved to MongoDB.
6. The backend creates a 7-day JWT containing the MongoDB user ID.
7. The JWT is returned as an HTTP-only `jwt` cookie.
8. Future authenticated routes can verify this cookie and identify the user.

## Frontend workflow

1. Vite serves the React application.
2. `Frontend/src/main.jsx` mounts `App.jsx`.
3. `Frontend/src/App.jsx` currently renders the Vite starter interface.
4. UI authentication, protected routes, API calls, chat screens, and Socket.IO integration can be built in this frontend.

## Development commands

### Backend

```powershell
cd Backend
npm run dev
```

### Frontend

```powershell
cd Frontend
npm run dev       # Start the Vite development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

## Production build

Build the frontend:

```powershell
cd Frontend
npm run build
```

The generated static files are written to `Frontend/dist`.

The Express server does not currently serve `Frontend/dist` or configure a production frontend fallback. Production deployment will require backend static-file configuration and appropriate environment variables.

## Planned development roadmap

- Complete login and logout controllers
- Add authentication middleware
- Add profile and session endpoints
- Create signup, login, and protected-route UI
- Add a MongoDB chat message model
- Create conversation and message REST APIs
- Configure Socket.IO for real-time delivery
- Add online-user presence and typing indicators
- Add profile-picture upload with Cloudinary
- Add input validation, error handling, and tests
- Add CORS configuration if frontend and backend use different origins
- Add a production deployment guide

## Security notes

- Use a strong, unique `JWT_SECRET`.
- Do not store real credentials in source control.
- Use HTTPS in production so secure cookies are protected in transit.
- Keep password validation consistent across signup and future login flows.
- Hash all passwords before they are stored.
