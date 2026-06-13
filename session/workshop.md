# Session Project

## Project Overview
A Node.js and Express-based application with MongoDB integration.

## Project Structure
```
session/
├── config/          - Configuration files
├── controller/      - Controller logic
├── middleware/      - Custom middleware
├── models/          - Mongoose models
├── node_modules/    - Dependencies
├── routes/          - API routes
├── utils/           - Utility functions
├── .env             - Environment variables
├── .gitignore       - Git ignore rules
├── index.js         - Application entry point
├── package.json     - Node project configuration
├── package-lock.json - Dependency lock file
└── workshop.md      - Project documentation
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Install development dependencies:
   ```bash
   npm install -D nodemon
   ```

### Configuration
Update `.env` file with your MongoDB connection string and JWT secret:
```
MONGODB_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/<database>?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=<your_jwt_secret_here>
```

### Running the Application
- **Development mode** (with auto-reload):
  ```bash
  npm run dev
  ```

- **Production mode**:
  ```bash
  npm start
  ```

### Example Requests
Register a new user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john.smith@example.com",
    "password": "StrongPass!23"
  }'
```

Login with the registered user:
```bash
curl -X POST http://localhost:5000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.smith@example.com",
    "password": "StrongPass!23"
  }'
```

Get user profile:
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer <token_from_login>"
```

Mock request payloads and response structure:
- Register:
  - `name`: `John Smith`
  - `email`: `john.smith@example.com`
  - `password`: `StrongPass!23`
- Login:
  - `email`: `john.smith@example.com`
  - `password`: `StrongPass!23`
- Profile request:
  - `Authorization`: `Bearer <token_from_login>`

Example profile response:
```json
{
  "success": true,
  "user": {
    "id": "64d1f2e7a2b3c4d5e6f7a8b9",
    "name": "John Smith",
    "email": "john.smith@example.com"
  }
}
```

## Technologies Used
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables

## API Endpoints
Routes to be added in `/routes` directory.

## Contributing
Feel free to submit issues and enhancement requests.

## License
ISC
