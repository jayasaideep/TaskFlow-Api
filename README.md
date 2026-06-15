# TaskFlow API

RESTful Backend Service for Task Management.

## 1. Project Overview

TaskFlow API is a secure RESTful backend service built with Node.js and Express.js for the TaskFlow Lite application. It replaces browser `localStorage` with server-side in-memory persistence and exposes HTTP endpoints for creating, reading, updating, and deleting tasks.

This project is designed for Internship Task 3 and intentionally uses an in-memory data store only. Database integration is reserved for a future task.

## 2. Features

- RESTful task management API
- In-memory task persistence
- Express routing and controller layers
- Centralized error handling middleware
- Custom security headers
- CORS support
- HTTP request logging with Morgan
- JSON request body parsing
- Postman collection with test scripts

## 3. Tech Stack

- Node.js
- Express.js
- ES Modules
- cors
- morgan
- helmet
- dotenv
- Postman

## 4. Folder Structure

```text
taskflow-api/
├── server.js
├── package.json
├── .env
├── src/
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── security.js
│   └── utils/
│       └── validators.js
└── tests/
    └── TaskFlow-API.postman_collection.json
```

## 5. API Endpoints

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | `/api/tasks` | Retrieve all tasks | `200 OK` |
| GET | `/api/tasks/:id` | Retrieve a single task | `200 OK` |
| POST | `/api/tasks` | Create a new task | `201 Created` |
| PUT | `/api/tasks/:id` | Update a task | `200 OK` |
| DELETE | `/api/tasks/:id` | Delete a task | `204 No Content` |

## 6. Request/Response Examples

### Create Task

Request:

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "text": "Learn Express"
}
```

Response:

```json
{
  "id": 1,
  "text": "Learn Express",
  "completed": false,
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

### Get All Tasks

Request:

```http
GET /api/tasks
```

Response:

```json
[
  {
    "id": 1,
    "text": "Learn Express",
    "completed": false,
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
]
```

### Get Task By ID

Request:

```http
GET /api/tasks/1
```

Response:

```json
{
  "id": 1,
  "text": "Learn Express",
  "completed": false,
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

### Update Task

Request:

```http
PUT /api/tasks/1
Content-Type: application/json
```

```json
{
  "text": "Updated Task",
  "completed": true
}
```

Response:

```json
{
  "id": 1,
  "text": "Updated Task",
  "completed": true,
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

### Delete Task

Request:

```http
DELETE /api/tasks/1
```

Response:

```text
204 No Content
```

### Invalid Payload

Request:

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "text": ""
}
```

Response:

```json
{
  "error": "Task text is required"
}
```

### Not Found

Response:

```json
{
  "error": "Task not found"
}
```

## 7. Installation Steps

Install dependencies:

```bash
npm install
```

## 8. Running the Server

Start the production server:

```bash
npm start
```

Start the development server with watch mode:

```bash
npm run dev
```

The API runs on:

```text
http://localhost:5000
```

The port is loaded from `.env`:

```env
PORT=5000
NODE_ENV=production
```

## 9. Testing with Postman

1. Open Postman.
2. Import `tests/TaskFlow-API.postman_collection.json`.
3. Confirm the `baseUrl` collection variable is `http://localhost:5000`.
4. Run the requests in this order:
   - Create Task
   - Get All Tasks
   - Get Task By ID
   - Update Task
   - Invalid Payload
   - Invalid ID
   - 404 Errors
   - Delete Task

The collection includes sample test scripts for status codes, response fields, invalid payloads, invalid IDs, 404 responses, and delete behavior.

## 10. Future Improvements

- Add database persistence in Task 4
- Add API versioning with `/api/v1/tasks`
- Add rate limiting for production traffic
- Add schema validation with Zod
- Add automated integration tests
