# Tasks API

A simple REST API built using Node.js and Express.js to perform CRUD (Create, Read, Update and Delete) operations on tasks.

## Features

- View all tasks.
- Get a specific task using its ID.
- Create new tasks.
- Update existing tasks.
- Delete tasks.
- JSON request and response handling.
- Proper HTTP status codes and error handling.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- Postman

## Installation and Setup

Make sure Node.js 18 or newer is installed.

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd tasks-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

   On Windows PowerShell, use `npm.cmd install` if necessary.

4. Start the server:

   ```bash
   npm start
   ```

   On Windows PowerShell, use `npm.cmd start` if necessary.

The server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description | Status Code |
|---|---|---|---|
| GET | `/tasks` | Get all tasks | 200 |
| GET | `/tasks/:id` | Get a task by ID | 200, 404 |
| POST | `/tasks` | Create a new task | 201, 400 |
| PUT | `/tasks/:id` | Update a task | 200, 400, 404 |
| DELETE | `/tasks/:id` | Delete a task | 204, 404 |

## Example JSON

### Create a Task (POST)

Request body:

```json
{
  "title": "Complete Java DSA",
  "done": false
}
```

### Update a Task (PUT)

Request body:

```json
{
  "title": "Complete Java DSA and practice",
  "done": true
}
```

## Testing

The API was tested using Postman.

All four CRUD operations were tested, including requests for tasks that do not exist.

## Project Decisions

- Tasks are stored in memory using an array. Data resets when the server restarts.
- PUT replaces the entire task.
- The title field is required.
- The done field defaults to false.
- Deleted IDs are not reused.