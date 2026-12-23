# API Documentation

## Project 2: Backend API Development

**DecodeLabs Industrial Training Kit — Batch 2026**

## Base URL

```text
http://localhost:3000/api
```

## 1. Get All Users

**Method:** `GET`

**Endpoint:** `/users`

**Description:** Retrieves all users currently stored in the application.

**Example request:**

```http
GET /api/users
```

**Successful response — 200 OK:**

```json
{
  "success": true,
  "message": "Users retrieved successfully.",
  "count": 1,
  "data": [
    {
      "id": 1,
      "name": "Fatima",
      "email": "fatima@example.com"
    }
  ]
}
```

## 2. Create a User

**Method:** `POST`

**Endpoint:** `/users`

**Description:** Creates a new user after validating the submitted information.

**Request header:**

```text
Content-Type: application/json
```

**Request body:**

```json
{
  "name": "Fatima",
  "email": "fatima@example.com"
}
```

**Successful response — 201 Created:**

```json
{
  "success": true,
  "message": "User created successfully.",
  "data": {
    "id": 1,
    "name": "Fatima",
    "email": "fatima@example.com"
  }
}
```

## Input Validation

The API checks that:

- Name and email are provided as strings.
- Neither field is empty.
- Name contains at least two characters.
- Email follows a basic valid email format.
- Duplicate email addresses are rejected.

Invalid input returns **400 Bad Request** with an explanatory JSON message.

## HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | OK — Data retrieved successfully |
| 201 | Created — User created successfully |
| 400 | Bad Request — Invalid input or JSON |
| 404 | Not Found — Endpoint does not exist |
| 500 | Internal Server Error |

## Error Response Example

```json
{
  "success": false,
  "message": "Please provide a valid email address."
}
```

## Data Storage

User records are stored in an in-memory array. The records are temporary and reset whenever the server restarts.

## Testing

The GET and POST endpoints were tested using HTTP requests. Successful responses, invalid input, and unknown endpoints were checked.