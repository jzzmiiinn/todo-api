# Todo REST API

A beginner-friendly REST API built with **Node.js** and **Express.js** to manage todo tasks. This project is part of my backend development learning journey.

## Features

- Create new todos
- Retrieve all todos
- Retrieve a todo by ID
- Filter todos by completion status
- Update existing todos
- Delete todos
- Custom logging middleware
- Organized routes and middleware

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Postman

## Getting Started

### Clone the repository

```bash
git clone https://github.com/jzzmiiinn/todo-api.git
```

### Navigate to the project

```bash
cd todo-api
```

### Install dependencies

```bash
npm install
```

### Run the server

```bash
npm run dev
```

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/todos` | Get all todos |
| GET | `/todos?done=true` | Get completed todos |
| GET | `/todos?done=false` | Get incomplete todos |
| GET | `/todos/:id` | Get a todo by ID |
| POST | `/todos` | Create a todo |
| PATCH | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |

## Example Request

### Create a Todo

`POST /todos`

```json
{
  "title": "Learn Express",
  "done": false
}
```

### Update a Todo

`PATCH /todos/1`

```json
{
  "done": true
}
```

## Testing

API endpoints can be tested using [Postman](https://www.postman.com/).

## What I Practiced

- REST API fundamentals
- Express routing
- HTTP methods and status codes
- Route parameters and query parameters
- CRUD operations
- Express middleware
- Organizing backend code into modules
- Testing APIs with Postman

## Future Improvements

- Integrate MongoDB for persistent data storage
- Add input validation
- Implement authentication and authorization
- Improve error handling

---

**Part of my journey toward becoming a Full-Stack Developer.**
