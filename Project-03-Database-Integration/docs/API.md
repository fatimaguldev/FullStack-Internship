
# API Documentation

Base URL: `http://localhost:3000`

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API welcome |
| GET | /api/health | Database health check |
| GET | /api/users | Retrieve all users |
| GET | /api/users/:id | Retrieve a user |
| POST | /api/users | Create a user |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |

## Create User

POST `/api/users`

Request body:

    {
      "name": "Fatima",
      "email": "fatima@example.com"
    }

Success response: 201 Created.

## Read Users

GET `/api/users`

Returns all registered users.

## Read Single User

GET `/api/users/1`

Returns a user by ID.

## Update User

PUT `/api/users/1`

Request body:

    {
      "name": "Fatima Updated",
      "email": "fatima.updated@example.com"
    }

Success response: 200 OK.

## Delete User

DELETE `/api/users/1`

Removes the specified user.

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input |
| 404 | Resource not found |
| 409 | Duplicate email |
| 500 | Internal server error |
| 503 | Database unavailable |
